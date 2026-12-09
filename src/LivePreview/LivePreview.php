<?php

declare(strict_types=1);

/**
 * This file is part of storyblok/symfony-bundle.
 *
 * (c) Storyblok GmbH <info@storyblok.com>
 * in cooperation with SensioLabs Deutschland <info@sensiolabs.de>
 *
 * For the full copyright and license information, please view the LICENSE
 * file that was distributed with this source code.
 */

namespace Storyblok\Bundle\LivePreview;

use Safe\Exceptions\JsonException;
use Storyblok\Api\Domain\Value\Dto\Version;
use Storyblok\Api\Domain\Value\Resolver\LinkType;
use Storyblok\Api\Resolver\ResolverInterface;
use Storyblok\Api\Response\StoryResponse;
use Storyblok\Bundle\ContentType\ContentTypeControllerDefinition;
use Symfony\Component\HttpFoundation\Request;
use function Safe\json_decode;
use function Safe\json_encode;

/**
 * Renders the story that the Visual Editor posts on each "input" event,
 * instead of the saved story.
 *
 * The browser part (public/storyblok-live-preview.js) posts the story to the
 * URL of the page as JSON: {"story": {...}}. The posted story comes from the
 * browser, so anyone can forge it. It is only used to render the response,
 * never for IDs, permissions or anything else the server relies on.
 */
final readonly class LivePreview
{
    private const string EDITABLE_PREFIX = '<!--#storyblok#';
    private const string EDITABLE_SUFFIX = '-->';
    private Version $version;

    public function __construct(
        string $version,
        private ?ResolverInterface $resolver = null,
        private bool $resolveRelations = false,
        private bool $resolveLinks = false,
    ) {
        $this->version = Version::from($version);
    }

    /**
     * Returns the posted story if the request is a live preview request,
     * null otherwise.
     *
     * @return null|array<string, mixed>
     */
    public function postedStory(Request $request): ?array
    {
        if (!Version::Draft->equals($this->version) || !self::isLivePreviewRequest($request)) {
            return null;
        }

        try {
            $story = $request->toArray()['story'] ?? null;
        } catch (\Throwable) {
            return null;
        }

        if (!\is_array($story) || !\is_array($story['content'] ?? null) || !\is_string($story['content']['component'] ?? null)) {
            return null;
        }

        /** @var array<string, mixed> $story */
        $story['content'] = self::addSpaceToEditables($story['content'], self::spaceId($request));

        return $story;
    }

    /**
     * Replaces the fields of the saved story with the posted ones.
     *
     * The saved story fills in the fields that the posted story can omit, such
     * as "default_full_slug". The editor sends references as UUIDs, so they
     * are resolved with the relations and links of the saved story, like
     * Storyblok\Api\StoriesResolvedApi does. A reference that the editor added
     * but that isn't saved yet stays a UUID until the story is saved.
     *
     * @param array<string, mixed> $story  the saved story
     * @param array<string, mixed> $posted the story from {@see postedStory()}
     *
     * @return array<string, mixed>
     */
    public function merge(array $story, array $posted, StoryResponse $response, ContentTypeControllerDefinition $definition): array
    {
        // A story posted to the URL of another story isn't rendered.
        if (isset($posted['id'], $story['id']) && (string) $posted['id'] !== (string) $story['id']) {
            return $story;
        }

        if (null !== $this->resolver && $this->resolveRelations && 0 !== $definition->resolveRelations->count()) {
            $posted = $this->resolver->resolve($posted, \array_slice($response->rels, 0, 50));
        }

        if (null !== $this->resolver && $this->resolveLinks && null !== $definition->resolveLinks->type) {
            $limit = LinkType::Story === $definition->resolveLinks->type ? 50 : 500;
            $posted = $this->resolver->resolve($posted, \array_slice($response->links, 0, $limit));
        }

        return \array_replace($story, $posted);
    }

    /**
     * The "_storyblok" query parameters are public, so they don't prove where
     * the request comes from. Requiring "application/json" forces a CORS
     * preflight for cross-origin requests, and "Sec-Fetch-Site" rejects
     * anything that isn't same-origin. These are the checks of the
     * live preview middleware of @storyblok/astro.
     */
    private static function isLivePreviewRequest(Request $request): bool
    {
        if (!$request->isMethod(Request::METHOD_POST)) {
            return false;
        }

        if (!$request->query->has('_storyblok') || !$request->query->has('_storyblok_c') || null === self::spaceId($request)) {
            return false;
        }

        $contentType = \strtolower(\trim(\explode(';', (string) $request->headers->get('Content-Type'))[0]));

        if ('application/json' !== $contentType) {
            return false;
        }

        $fetchSite = $request->headers->get('Sec-Fetch-Site');

        return null === $fetchSite || 'same-origin' === $fetchSite;
    }

    private static function spaceId(Request $request): ?string
    {
        $token = $request->query->all()['_storyblok_tk'] ?? null;

        if (!\is_array($token) || !\is_scalar($token['space_id'] ?? null) || '' === (string) $token['space_id']) {
            return null;
        }

        return (string) $token['space_id'];
    }

    /**
     * The "_editable" values in the "input" payload of the Visual Editor have
     * no "space" key, unlike the ones from the Content Delivery API, and
     * Storyblok\Api\Domain\Type\Editable requires it. Adds the space ID from
     * the URL of the editor.
     *
     * @param array<mixed> $values
     *
     * @return array<mixed>
     */
    private static function addSpaceToEditables(array $values, ?string $spaceId): array
    {
        if (null === $spaceId) {
            return $values;
        }

        foreach ($values as $key => $value) {
            if (\is_array($value)) {
                $values[$key] = self::addSpaceToEditables($value, $spaceId);

                continue;
            }

            if ('_editable' !== $key || !\is_string($value) || !\str_starts_with($value, self::EDITABLE_PREFIX) || !\str_ends_with($value, self::EDITABLE_SUFFIX)) {
                continue;
            }

            try {
                $editable = json_decode(\substr($value, \strlen(self::EDITABLE_PREFIX), -\strlen(self::EDITABLE_SUFFIX)), true);
            } catch (JsonException) {
                continue;
            }

            if (\is_array($editable) && !isset($editable['space'])) {
                $editable['space'] = $spaceId;
                $values[$key] = self::EDITABLE_PREFIX.json_encode($editable).self::EDITABLE_SUFFIX;
            }
        }

        return $values;
    }
}

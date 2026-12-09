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

namespace Storyblok\Bundle\Twig;

use Storyblok\Api\Domain\Value\Dto\Version;
use Storyblok\Bundle\Editable\EditableInterface;
use Symfony\Component\HttpFoundation\RequestStack;
use Twig\Environment;
use Twig\Extension\AbstractExtension;
use Twig\TwigFilter;
use Twig\TwigFunction;
use function Safe\hash_file;

final class LiveEditorExtension extends AbstractExtension
{
    /**
     * The build of @storyblok/live-preview in public/, served by the
     * application after "assets:install".
     */
    public const string SCRIPT_PATH = 'bundles/storyblok/storyblok-live-preview.js';
    private Version $version;

    public function __construct(
        string $version = 'draft',
        private ?RequestStack $requestStack = null,
        private bool $livePreview = false,
    ) {
        $this->version = Version::from($version);
    }

    /**
     * @return TwigFunction[]
     */
    public function getFunctions(): array
    {
        return [
            new TwigFunction(
                'storyblok_js_bridge_scripts',
                $this->includeStoryblokBridge(...),
                ['is_safe' => ['html'], 'needs_environment' => true],
            ),
        ];
    }

    public function includeStoryblokBridge(Environment $twig): string
    {
        if (!Version::Draft->equals($this->version)) {
            return '';
        }

        return $twig->render('@Storyblok/extensions/storyblok_bridge.html.twig', [
            'version' => $this->version,
            'script_url' => $this->scriptUrl(),
            'options' => [
                'livePreview' => $this->livePreview,
            ],
        ]);
    }

    /**
     * @return TwigFilter[]
     */
    public function getFilters(): array
    {
        return [
            new TwigFilter('storyblok_attributes', $this->attributes(...), ['needs_environment' => true, 'is_safe' => ['html']]),
        ];
    }

    public function attributes(Environment $twig, EditableInterface $editable): string
    {
        if (null === $editable->editable() || Version::Published->equals($this->version)) {
            return '';
        }

        return $twig->render('@Storyblok/extensions/storyblok_attributes.html.twig', [
            'editable' => $editable->editable(),
        ]);
    }

    /**
     * The "v" query parameter changes when the bundle ships a new build, so
     * that browsers don't use a cached copy of the previous one.
     */
    private function scriptUrl(): string
    {
        $basePath = $this->requestStack?->getMainRequest()?->getBasePath() ?? '';

        return \sprintf('%s/%s?v=%s', $basePath, self::SCRIPT_PATH, hash_file('xxh3', __DIR__.'/../../public/storyblok-live-preview.js'));
    }
}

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

namespace Storyblok\Bundle\Tests\Unit\Twig;

use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\TestCase;
use Storyblok\Bundle\Tests\Double\Block\EditableBlock;
use Storyblok\Bundle\Tests\Util\FakerTrait;
use Storyblok\Bundle\Twig\LiveEditorExtension;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\RequestStack;
use Twig\Environment;
use Twig\Loader\FilesystemLoader;
use function Safe\hash_file;
use function Safe\json_encode;

final class LiveEditorExtensionTest extends TestCase
{
    use FakerTrait;

    #[Test]
    public function getFilters(): void
    {
        $filters = (new LiveEditorExtension())->getFilters();

        self::assertCount(1, $filters);
        self::assertSame('storyblok_attributes', $filters[0]->getName());
    }

    #[Test]
    public function getFunctions(): void
    {
        $functions = (new LiveEditorExtension())->getFunctions();

        self::assertCount(1, $functions);
        self::assertSame('storyblok_js_bridge_scripts', $functions[0]->getName());
    }

    #[Test]
    public function attributes(): void
    {
        $faker = self::faker();
        $loader = new FilesystemLoader();
        $loader->setPaths(__DIR__.'/../../../templates', 'Storyblok');

        $twig = new Environment($loader);

        $block = new EditableBlock([
            '_editable' => $faker->editable(
                uid: $uid = $faker->uuid(),
                id: $id = (string) $faker->numberBetween(1, 1000),
            ),
        ]);

        self::assertSame(
            \sprintf('data-blok-c="%s" data-blok-uid="%d-%s"', htmlspecialchars(json_encode($block->editable()?->toArray())), $id, $uid),
            (new LiveEditorExtension())->attributes($twig, $block),
        );
    }

    #[Test]
    public function includeStoryblokBridgeWithVersionPublished(): void
    {
        $loader = new FilesystemLoader();
        $loader->setPaths(__DIR__.'/../../../templates', 'Storyblok');

        $twig = new Environment($loader);

        self::assertEmpty((new LiveEditorExtension('published'))->includeStoryblokBridge($twig));
    }

    #[Test]
    public function includeStoryblokBridgeWithVersionDraft(): void
    {
        self::assertSame(
            self::expectedBridge('/bundles/storyblok/storyblok-live-preview.js', '{"livePreview":false}'),
            (new LiveEditorExtension())->includeStoryblokBridge(self::twig()),
        );
    }

    #[Test]
    public function includeStoryblokBridgeWithLivePreview(): void
    {
        self::assertSame(
            self::expectedBridge('/bundles/storyblok/storyblok-live-preview.js', '{"livePreview":true}'),
            (new LiveEditorExtension('draft', livePreview: true))->includeStoryblokBridge(self::twig()),
        );
    }

    #[Test]
    public function includeStoryblokBridgeUsesTheBasePathOfTheRequest(): void
    {
        $requestStack = new RequestStack();
        $requestStack->push(Request::create('http://localhost/app/index.php/home', server: [
            'SCRIPT_FILENAME' => '/var/www/app/index.php',
            'SCRIPT_NAME' => '/app/index.php',
        ]));

        self::assertSame(
            self::expectedBridge('/app/bundles/storyblok/storyblok-live-preview.js', '{"livePreview":false}'),
            (new LiveEditorExtension('draft', $requestStack))->includeStoryblokBridge(self::twig()),
        );
    }

    private static function twig(): Environment
    {
        $loader = new FilesystemLoader();
        $loader->setPaths(__DIR__.'/../../../templates', 'Storyblok');

        return new Environment($loader);
    }

    private static function expectedBridge(string $path, string $options): string
    {
        $url = \sprintf('%s?v=%s', $path, hash_file('xxh3', __DIR__.'/../../../public/storyblok-live-preview.js'));

        return <<<HTML
            <script type="module">
                    if (new URLSearchParams(window.location.search).has('_storyblok')) {
                        import("{$url}").then(({ startStoryblokPreview }) => startStoryblokPreview({$options}))
                    }
                </script>
            HTML;
    }
}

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

namespace Storyblok\Bundle\Tests\Unit\DependencyInjection;

use Matthias\SymfonyConfigTest\PhpUnit\ConfigurationTestCaseTrait;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\TestCase;
use Storyblok\Bundle\DependencyInjection\Configuration;
use Storyblok\Bundle\Tests\Util\FakerTrait;
use Symfony\Component\Config\Definition\Processor;

final class ConfigurationTest extends TestCase
{
    use ConfigurationTestCaseTrait;
    use FakerTrait;

    #[Test]
    public function values(): void
    {
        $faker = self::faker();
        $url = $faker->url();
        $token = $faker->uuid();
        $secret = $faker->uuid();
        $version = $faker->randomElement(['draft', 'published']);
        $autoResolveRelations = $faker->boolean();
        $autoResolveLinks = $faker->boolean();
        $templatePath = $faker->word();
        $maxAge = $faker->numberBetween(3600);
        $public = $faker->boolean();
        $cdnMaxAge = $faker->numberBetween(3600);
        $cdnSmaxAge = $faker->numberBetween(3600);
        $cdnPublic = $faker->boolean();

        self::assertProcessedConfigurationEquals([
            ['base_uri' => $url],
            ['token' => $token],
            ['webhook_secret' => $secret],
            ['version' => $version],
            ['auto_resolve_relations' => $autoResolveRelations],
            ['auto_resolve_links' => $autoResolveLinks],
            ['blocks_template_path' => $templatePath],
            [
                'controller' => [
                    'ascending_redirect_fallback' => false,
                    'cache' => [
                        'public' => $public,
                        'max_age' => $maxAge,
                    ],
                ],
            ],
            [
                'cdn' => [
                    'enabled' => true,
                    'storage' => [
                        'type' => 'filesystem',
                        'path' => '/custom/cdn/path',
                    ],
                    'cache' => [
                        'public' => $cdnPublic,
                        'max_age' => $cdnMaxAge,
                        'smax_age' => $cdnSmaxAge,
                    ],
                ],
            ],
        ], [
            'base_uri' => $url,
            'token' => $token,
            'management_token' => null,
            'space_id' => null,
            'webhook_secret' => $secret,
            'version' => $version,
            'auto_resolve_relations' => $autoResolveRelations,
            'auto_resolve_links' => $autoResolveLinks,
            'blocks_template_path' => $templatePath,
            'live_preview' => [
                'enabled' => false,
            ],
            'controller' => [
                'ascending_redirect_fallback' => false,
                'cache' => [
                    'public' => $public,
                    'must_revalidate' => null,
                    'etag' => null,
                    'max_age' => $maxAge,
                    'smax_age' => null,
                ],
            ],
            'cdn' => [
                'enabled' => true,
                'storage' => [
                    'type' => 'filesystem',
                    'path' => '/custom/cdn/path',
                ],
                'cache' => [
                    'public' => $cdnPublic,
                    'etag' => null,
                    'max_age' => $cdnMaxAge,
                    'smax_age' => $cdnSmaxAge,
                ],
            ],
        ]);
    }

    #[Test]
    public function managementCredentialsCanBeConfigured(): void
    {
        $faker = self::faker();
        $url = $faker->url();
        $token = $faker->uuid();
        $managementToken = $faker->uuid();
        $spaceId = (string) $faker->numberBetween(1, 999999);

        self::assertProcessedConfigurationEquals([
            ['base_uri' => $url],
            ['token' => $token],
            ['management_token' => $managementToken],
            ['space_id' => $spaceId],
        ], [
            'base_uri' => $url,
            'token' => $token,
            'management_token' => $managementToken,
            'space_id' => $spaceId,
            'webhook_secret' => null,
            'version' => 'published',
            'auto_resolve_relations' => false,
            'auto_resolve_links' => false,
            'blocks_template_path' => 'blocks',
            'live_preview' => [
                'enabled' => false,
            ],
            'controller' => [
                'ascending_redirect_fallback' => false,
                'cache' => [
                    'public' => null,
                    'must_revalidate' => null,
                    'etag' => null,
                    'max_age' => null,
                    'smax_age' => null,
                ],
            ],
            'cdn' => [
                'enabled' => true,
                'storage' => [
                    'type' => 'filesystem',
                    'path' => '%kernel.project_dir%/var/cdn',
                ],
                'cache' => [
                    'public' => null,
                    'etag' => null,
                    'max_age' => null,
                    'smax_age' => null,
                ],
            ],
        ]);
    }

    #[Test]
    public function managementTokenRequiresSpaceId(): void
    {
        $faker = self::faker();

        self::assertConfigurationIsInvalid([
            ['base_uri' => $faker->url()],
            ['token' => $faker->uuid()],
            ['management_token' => $faker->uuid()],
        ], 'The "storyblok.space_id" option must be configured when "storyblok.management_token" is set.');
    }

    #[Test]
    public function spaceIdRequiresManagementToken(): void
    {
        $faker = self::faker();

        self::assertConfigurationIsInvalid([
            ['base_uri' => $faker->url()],
            ['token' => $faker->uuid()],
            ['space_id' => (string) $faker->numberBetween(1, 999999)],
        ], 'The "storyblok.management_token" option must be configured when "storyblok.space_id" is set.');
    }

    #[Test]
    public function defaults(): void
    {
        $faker = self::faker();
        $url = $faker->url();
        $token = $faker->uuid();

        self::assertProcessedConfigurationEquals([
            ['base_uri' => $url],
            ['token' => $token],
        ], [
            'base_uri' => $url,
            'token' => $token,
            'management_token' => null,
            'space_id' => null,
            'webhook_secret' => null,
            'version' => 'published',
            'auto_resolve_relations' => false,
            'auto_resolve_links' => false,
            'blocks_template_path' => 'blocks',
            'live_preview' => [
                'enabled' => false,
            ],
            'controller' => [
                'ascending_redirect_fallback' => false,
                'cache' => [
                    'public' => null,
                    'must_revalidate' => null,
                    'etag' => null,
                    'max_age' => null,
                    'smax_age' => null,
                ],
            ],
            'cdn' => [
                'enabled' => true,
                'storage' => [
                    'type' => 'filesystem',
                    'path' => '%kernel.project_dir%/var/cdn',
                ],
                'cache' => [
                    'public' => null,
                    'etag' => null,
                    'max_age' => null,
                    'smax_age' => null,
                ],
            ],
        ]);
    }

    #[Test]
    public function cdnCanBeExplicitlyDisabled(): void
    {
        $faker = self::faker();
        $url = $faker->url();
        $token = $faker->uuid();

        self::assertProcessedConfigurationEquals([
            ['base_uri' => $url],
            ['token' => $token],
            ['cdn' => ['enabled' => false]],
        ], [
            'base_uri' => $url,
            'token' => $token,
            'management_token' => null,
            'space_id' => null,
            'webhook_secret' => null,
            'version' => 'published',
            'auto_resolve_relations' => false,
            'auto_resolve_links' => false,
            'blocks_template_path' => 'blocks',
            'live_preview' => [
                'enabled' => false,
            ],
            'controller' => [
                'ascending_redirect_fallback' => false,
                'cache' => [
                    'public' => null,
                    'must_revalidate' => null,
                    'etag' => null,
                    'max_age' => null,
                    'smax_age' => null,
                ],
            ],
            'cdn' => [
                'enabled' => false,
                'storage' => [
                    'type' => 'filesystem',
                    'path' => '%kernel.project_dir%/var/cdn',
                ],
                'cache' => [
                    'public' => null,
                    'etag' => null,
                    'max_age' => null,
                    'smax_age' => null,
                ],
            ],
        ]);
    }

    #[Test]
    public function cdnCacheCanBeCustomized(): void
    {
        $faker = self::faker();
        $url = $faker->url();
        $token = $faker->uuid();

        self::assertProcessedConfigurationEquals([
            ['base_uri' => $url],
            ['token' => $token],
            ['cdn' => ['cache' => ['max_age' => 3600]]],
        ], [
            'base_uri' => $url,
            'token' => $token,
            'management_token' => null,
            'space_id' => null,
            'webhook_secret' => null,
            'version' => 'published',
            'auto_resolve_relations' => false,
            'auto_resolve_links' => false,
            'blocks_template_path' => 'blocks',
            'live_preview' => [
                'enabled' => false,
            ],
            'controller' => [
                'ascending_redirect_fallback' => false,
                'cache' => [
                    'public' => null,
                    'must_revalidate' => null,
                    'etag' => null,
                    'max_age' => null,
                    'smax_age' => null,
                ],
            ],
            'cdn' => [
                'enabled' => true,
                'storage' => [
                    'type' => 'filesystem',
                    'path' => '%kernel.project_dir%/var/cdn',
                ],
                'cache' => [
                    'public' => null,
                    'etag' => null,
                    'max_age' => 3600,
                    'smax_age' => null,
                ],
            ],
        ]);
    }

    #[Test]
    public function cdnStorageTypeCanBeCustom(): void
    {
        $faker = self::faker();
        $url = $faker->url();
        $token = $faker->uuid();

        self::assertProcessedConfigurationEquals([
            ['base_uri' => $url],
            ['token' => $token],
            ['cdn' => ['storage' => ['type' => 'custom']]],
        ], [
            'base_uri' => $url,
            'token' => $token,
            'management_token' => null,
            'space_id' => null,
            'webhook_secret' => null,
            'version' => 'published',
            'auto_resolve_relations' => false,
            'auto_resolve_links' => false,
            'blocks_template_path' => 'blocks',
            'live_preview' => [
                'enabled' => false,
            ],
            'controller' => [
                'ascending_redirect_fallback' => false,
                'cache' => [
                    'public' => null,
                    'must_revalidate' => null,
                    'etag' => null,
                    'max_age' => null,
                    'smax_age' => null,
                ],
            ],
            'cdn' => [
                'enabled' => true,
                'storage' => [
                    'type' => 'custom',
                    'path' => '%kernel.project_dir%/var/cdn',
                ],
                'cache' => [
                    'public' => null,
                    'etag' => null,
                    'max_age' => null,
                    'smax_age' => null,
                ],
            ],
        ]);
    }

    #[Test]
    public function cdnStoragePathCannotBeSetWithCustomType(): void
    {
        $faker = self::faker();
        $url = $faker->url();
        $token = $faker->uuid();

        self::assertConfigurationIsInvalid(
            [
                ['base_uri' => $url],
                ['token' => $token],
                ['cdn' => ['storage' => ['type' => 'custom', 'path' => '/custom/path']]],
            ],
            'The "path" option should not be set when using "custom" storage type.',
        );
    }

    #[Test]
    public function cdnNullMeansEnabledWithDefaults(): void
    {
        $faker = self::faker();
        $url = $faker->url();
        $token = $faker->uuid();

        self::assertProcessedConfigurationEquals([
            ['base_uri' => $url],
            ['token' => $token],
            ['cdn' => null],
        ], [
            'base_uri' => $url,
            'token' => $token,
            'management_token' => null,
            'space_id' => null,
            'webhook_secret' => null,
            'version' => 'published',
            'auto_resolve_relations' => false,
            'auto_resolve_links' => false,
            'blocks_template_path' => 'blocks',
            'live_preview' => [
                'enabled' => false,
            ],
            'controller' => [
                'ascending_redirect_fallback' => false,
                'cache' => [
                    'public' => null,
                    'must_revalidate' => null,
                    'etag' => null,
                    'max_age' => null,
                    'smax_age' => null,
                ],
            ],
            'cdn' => [
                'enabled' => true,
                'storage' => [
                    'type' => 'filesystem',
                    'path' => '%kernel.project_dir%/var/cdn',
                ],
                'cache' => [
                    'public' => null,
                    'etag' => null,
                    'max_age' => null,
                    'smax_age' => null,
                ],
            ],
        ]);
    }

    #[Test]
    public function cdnTrueMeansEnabledWithDefaults(): void
    {
        $faker = self::faker();
        $url = $faker->url();
        $token = $faker->uuid();

        self::assertProcessedConfigurationEquals([
            ['base_uri' => $url],
            ['token' => $token],
            ['cdn' => true],
        ], [
            'base_uri' => $url,
            'token' => $token,
            'management_token' => null,
            'space_id' => null,
            'webhook_secret' => null,
            'version' => 'published',
            'auto_resolve_relations' => false,
            'auto_resolve_links' => false,
            'blocks_template_path' => 'blocks',
            'live_preview' => [
                'enabled' => false,
            ],
            'controller' => [
                'ascending_redirect_fallback' => false,
                'cache' => [
                    'public' => null,
                    'must_revalidate' => null,
                    'etag' => null,
                    'max_age' => null,
                    'smax_age' => null,
                ],
            ],
            'cdn' => [
                'enabled' => true,
                'storage' => [
                    'type' => 'filesystem',
                    'path' => '%kernel.project_dir%/var/cdn',
                ],
                'cache' => [
                    'public' => null,
                    'etag' => null,
                    'max_age' => null,
                    'smax_age' => null,
                ],
            ],
        ]);
    }

    #[Test]
    public function cdnFalseMeansDisabled(): void
    {
        $faker = self::faker();
        $url = $faker->url();
        $token = $faker->uuid();

        self::assertProcessedConfigurationEquals([
            ['base_uri' => $url],
            ['token' => $token],
            ['cdn' => false],
        ], [
            'base_uri' => $url,
            'token' => $token,
            'management_token' => null,
            'space_id' => null,
            'webhook_secret' => null,
            'version' => 'published',
            'auto_resolve_relations' => false,
            'auto_resolve_links' => false,
            'blocks_template_path' => 'blocks',
            'live_preview' => [
                'enabled' => false,
            ],
            'controller' => [
                'ascending_redirect_fallback' => false,
                'cache' => [
                    'public' => null,
                    'must_revalidate' => null,
                    'etag' => null,
                    'max_age' => null,
                    'smax_age' => null,
                ],
            ],
            'cdn' => [
                'enabled' => false,
                'storage' => [
                    'type' => 'filesystem',
                    'path' => '%kernel.project_dir%/var/cdn',
                ],
                'cache' => [
                    'public' => null,
                    'etag' => null,
                    'max_age' => null,
                    'smax_age' => null,
                ],
            ],
        ]);
    }

    #[Test]
    public function configBaseUriMustExist(): void
    {
        $faker = self::faker();
        $token = $faker->uuid();

        self::assertConfigurationIsInvalid(
            [['token' => $token]],
            'The child config "base_uri" under "storyblok" must be configured.',
        );
    }

    #[Test]
    public function configTokenMustExist(): void
    {
        $faker = self::faker();
        $url = $faker->url();

        self::assertConfigurationIsInvalid(
            [['base_uri' => $url]],
            'The child config "token" under "storyblok" must be configured.',
        );
    }

    #[Test]
    public function controllerCacheSmaxAgeWithPrivateTriggersDeprecation(): void
    {
        $faker = self::faker();
        $url = $faker->url();
        $token = $faker->uuid();

        $this->expectUserDeprecationMessage('Since storyblok/symfony-bundle 1.16.0: Setting "smax_age" with "public: false" in "storyblok.controller.cache" is deprecated. The s-maxage directive is only applicable to shared caches (CDN/proxy), which require public caching. This configuration will throw an exception in 2.0.');

        self::assertProcessedConfigurationEquals([
            ['base_uri' => $url],
            ['token' => $token],
            ['controller' => ['cache' => ['public' => false, 'smax_age' => 3600]]],
        ], [
            'base_uri' => $url,
            'token' => $token,
            'management_token' => null,
            'space_id' => null,
            'webhook_secret' => null,
            'version' => 'published',
            'auto_resolve_relations' => false,
            'auto_resolve_links' => false,
            'blocks_template_path' => 'blocks',
            'live_preview' => [
                'enabled' => false,
            ],
            'controller' => [
                'ascending_redirect_fallback' => false,
                'cache' => [
                    'public' => false,
                    'must_revalidate' => null,
                    'etag' => null,
                    'max_age' => null,
                    'smax_age' => 3600,
                ],
            ],
            'cdn' => [
                'enabled' => true,
                'storage' => [
                    'type' => 'filesystem',
                    'path' => '%kernel.project_dir%/var/cdn',
                ],
                'cache' => [
                    'public' => null,
                    'etag' => null,
                    'max_age' => null,
                    'smax_age' => null,
                ],
            ],
        ]);
    }

    #[Test]
    public function cdnCacheSmaxAgeWithPrivateTriggersDeprecation(): void
    {
        $faker = self::faker();
        $url = $faker->url();
        $token = $faker->uuid();

        $this->expectUserDeprecationMessage('Since storyblok/symfony-bundle 1.16.0: Setting "smax_age" with "public: false" in "storyblok.cdn.cache" is deprecated. The s-maxage directive is only applicable to shared caches (CDN/proxy), which require public caching. This configuration will throw an exception in 2.0.');

        self::assertProcessedConfigurationEquals([
            ['base_uri' => $url],
            ['token' => $token],
            ['cdn' => ['cache' => ['public' => false, 'smax_age' => 3600]]],
        ], [
            'base_uri' => $url,
            'token' => $token,
            'management_token' => null,
            'space_id' => null,
            'webhook_secret' => null,
            'version' => 'published',
            'auto_resolve_relations' => false,
            'auto_resolve_links' => false,
            'blocks_template_path' => 'blocks',
            'live_preview' => [
                'enabled' => false,
            ],
            'controller' => [
                'ascending_redirect_fallback' => false,
                'cache' => [
                    'public' => null,
                    'must_revalidate' => null,
                    'etag' => null,
                    'max_age' => null,
                    'smax_age' => null,
                ],
            ],
            'cdn' => [
                'enabled' => true,
                'storage' => [
                    'type' => 'filesystem',
                    'path' => '%kernel.project_dir%/var/cdn',
                ],
                'cache' => [
                    'public' => false,
                    'etag' => null,
                    'max_age' => null,
                    'smax_age' => 3600,
                ],
            ],
        ]);
    }

    #[DataProvider('livePreviewEnabledValues')]
    #[Test]
    public function livePreviewCanBeEnabled(mixed $value): void
    {
        $faker = self::faker();

        $config = (new Processor())->processConfiguration(new Configuration(), [
            ['base_uri' => $faker->url(), 'token' => $faker->uuid(), 'live_preview' => $value],
        ]);

        self::assertSame(['enabled' => true], $config['live_preview']);
    }

    /**
     * @return iterable<string, array{mixed}>
     */
    public static function livePreviewEnabledValues(): iterable
    {
        yield 'true' => [true];
        yield 'array' => [['enabled' => true]];
    }

    protected function getConfiguration(): Configuration
    {
        return new Configuration();
    }
}

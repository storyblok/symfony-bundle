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

namespace Storyblok\Bundle\Tests\Unit\ContentType\Listener;

use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\TestCase;
use Psr\Log\NullLogger;
use Storyblok\Api\Domain\Value\Resolver\LinkType;
use Storyblok\Api\Domain\Value\Resolver\RelationCollection;
use Storyblok\Api\Domain\Value\Resolver\ResolveLinks;
use Storyblok\Api\Response\StoryResponse;
use Storyblok\Api\StoriesApiInterface;
use Storyblok\Bundle\ContentType\ContentTypeControllerDefinition;
use Storyblok\Bundle\ContentType\ContentTypeControllerRegistry;
use Storyblok\Bundle\ContentType\ContentTypeStorage;
use Storyblok\Bundle\ContentType\Exception\InvalidStoryException;
use Storyblok\Bundle\ContentType\Exception\StoryNotFoundException;
use Storyblok\Bundle\ContentType\Listener\ResolveControllerListener;
use Storyblok\Bundle\LivePreview\LivePreview;
use Storyblok\Bundle\Routing\Route;
use Storyblok\Bundle\Tests\Double\ContentType\FailingContentType;
use Storyblok\Bundle\Tests\Double\ContentType\SampleContentType;
use Storyblok\Bundle\Tests\Double\Controller\SampleController;
use Storyblok\Bundle\Tests\Double\Controller\SampleWithSlugController;
use Storyblok\Bundle\Tests\Util\FakerTrait;
use Storyblok\Bundle\Tests\Util\TestKernel;
use Symfony\Component\DependencyInjection\Container;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpKernel\Event\ControllerEvent;
use Symfony\Component\HttpKernel\KernelInterface;
use Symfony\Contracts\HttpClient\Exception\ClientExceptionInterface;
use Symfony\Contracts\HttpClient\ResponseInterface;

final class ResolveControllerListenerTest extends TestCase
{
    use FakerTrait;

    #[Test]
    public function resolvesController(): void
    {
        $api = self::createMock(StoriesApiInterface::class);
        $api->expects($this->once())
            ->method('bySlug')
            ->willReturn(new StoryResponse([
                'story' => [
                    'content' => [
                        'component' => SampleContentType::type(),
                    ],
                    'default_full_slug' => SampleWithSlugController::SLUG,
                    'full_slug' => SampleWithSlugController::SLUG,
                ],
                'cv' => 0,
                'rels' => [],
                'links' => [],
            ]));

        $container = new Container();
        $container->set(SampleController::class, new SampleController());

        $registry = new ContentTypeControllerRegistry();
        $registry->add(new ContentTypeControllerDefinition(SampleController::class, SampleContentType::class, 'sample_content_type'));

        $storage = new ContentTypeStorage();

        $listener = new ResolveControllerListener($api, $container, $registry, $storage, new NullLogger(), 'draft');

        $request = new Request();
        $request->attributes->set('_route', Route::CONTENT_TYPE);
        $request->attributes->set('_route_params', ['slug' => self::faker()->slug()]);

        $listener($event = new ControllerEvent(
            TestKernel::create([], self::class, static fn () => ''),
            static fn () => '',
            $request,
            KernelInterface::MAIN_REQUEST,
        ));

        self::assertSame(SampleController::class, $event->getController()::class);
        self::assertSame(SampleContentType::class, $request->attributes->get('_storyblok_content_type'));
        self::assertNotNull($storage->getContentType());
    }

    #[DataProvider('livePreviewCases')]
    #[Test]
    public function resolvesControllerWithThePostedStoryOfALivePreviewRequest(?LivePreview $livePreview, string $method, string $expectedPublishedAt): void
    {
        $api = self::createStub(StoriesApiInterface::class);
        $api->method('bySlug')
            ->willReturn(new StoryResponse([
                'story' => [
                    'id' => 1,
                    'content' => [
                        'component' => SampleContentType::type(),
                    ],
                    'default_full_slug' => 'home',
                    'full_slug' => 'home',
                    'published_at' => '2020-01-01T10:00:00+00:00',
                ],
                'cv' => 0,
                'rels' => [],
                'links' => [],
            ]));

        $container = new Container();
        $container->set(SampleController::class, new SampleController());

        $registry = new ContentTypeControllerRegistry();
        $registry->add(new ContentTypeControllerDefinition(SampleController::class, SampleContentType::class, 'sample_content_type'));

        $storage = new ContentTypeStorage();

        $listener = new ResolveControllerListener($api, $container, $registry, $storage, new NullLogger(), 'draft', $livePreview);

        $request = Request::create('/home?_storyblok=1&_storyblok_c=page&_storyblok_tk[space_id]=1', $method, content: \json_encode([
            'story' => [
                'id' => 1,
                'content' => [
                    'component' => SampleContentType::type(),
                ],
                'published_at' => '2026-12-08T10:00:00+00:00',
            ],
        ], \JSON_THROW_ON_ERROR));
        $request->headers->set('Content-Type', 'application/json');
        $request->attributes->set('_route', Route::CONTENT_TYPE);
        $request->attributes->set('_route_params', ['slug' => 'home']);

        $listener(new ControllerEvent(
            TestKernel::create([], self::class, static fn () => ''),
            static fn () => '',
            $request,
            KernelInterface::MAIN_REQUEST,
        ));

        self::assertSame($expectedPublishedAt, $storage->getContentType()?->publishedAt()->format(\DATE_ATOM));
    }

    /**
     * @return iterable<string, array{?LivePreview, string, string}>
     */
    public static function livePreviewCases(): iterable
    {
        yield 'live preview enabled, live preview request' => [new LivePreview('draft'), 'POST', '2026-12-08T10:00:00+00:00'];
        yield 'live preview enabled, normal request' => [new LivePreview('draft'), 'GET', '2020-01-01T10:00:00+00:00'];
        yield 'live preview disabled, live preview request' => [null, 'POST', '2020-01-01T10:00:00+00:00'];
    }

    #[Test]
    public function resolvesControllerBySlug(): void
    {
        $api = self::createMock(StoriesApiInterface::class);
        $api->expects($this->once())
            ->method('bySlug')
            ->willReturn(new StoryResponse([
                'story' => [
                    'content' => [
                        'component' => SampleContentType::type(),
                    ],
                    'default_full_slug' => SampleWithSlugController::SLUG,
                    'full_slug' => SampleWithSlugController::SLUG,
                ],
                'cv' => 0,
                'rels' => [],
                'links' => [],
            ]));

        $container = new Container();
        $container->set(SampleController::class, new SampleController());
        $container->set(SampleWithSlugController::class, new SampleWithSlugController());

        $registry = new ContentTypeControllerRegistry();
        $registry->add(new ContentTypeControllerDefinition(SampleController::class, SampleContentType::class, 'sample_content_type'));
        $registry->add(new ContentTypeControllerDefinition(SampleWithSlugController::class, SampleContentType::class, 'sample_content_type', '/'.SampleWithSlugController::SLUG));

        $storage = new ContentTypeStorage();

        $listener = new ResolveControllerListener($api, $container, $registry, $storage, new NullLogger(), 'draft');

        $request = new Request();
        $request->attributes->set('_route', Route::CONTENT_TYPE);
        $request->attributes->set('_route_params', ['slug' => SampleWithSlugController::SLUG]);

        $listener($event = new ControllerEvent(
            TestKernel::create([], self::class, static fn () => ''),
            static fn () => '',
            $request,
            KernelInterface::MAIN_REQUEST,
        ));

        self::assertSame(SampleWithSlugController::class, $event->getController()::class);
        self::assertSame(SampleContentType::class, $request->attributes->get('_storyblok_content_type'));
        self::assertNotNull($storage->getContentType());
    }

    #[Test]
    public function resolvesControllerBySlugWithoutLocalizedSlugAppInstalled(): void
    {
        $api = self::createMock(StoriesApiInterface::class);
        $api->expects($this->once())
            ->method('bySlug')
            ->willReturn(new StoryResponse([
                'story' => [
                    'content' => [
                        'component' => SampleContentType::type(),
                    ],
                    'default_full_slug' => null,
                    'full_slug' => SampleWithSlugController::SLUG,
                ],
                'cv' => 0,
                'rels' => [],
                'links' => [],
            ]));

        $container = new Container();
        $container->set(SampleController::class, new SampleController());
        $container->set(SampleWithSlugController::class, new SampleWithSlugController());

        $registry = new ContentTypeControllerRegistry();
        $registry->add(new ContentTypeControllerDefinition(SampleController::class, SampleContentType::class, 'sample_content_type'));
        $registry->add(new ContentTypeControllerDefinition(SampleWithSlugController::class, SampleContentType::class, 'sample_content_type', '/'.SampleWithSlugController::SLUG));

        $storage = new ContentTypeStorage();

        $listener = new ResolveControllerListener($api, $container, $registry, $storage, new NullLogger(), 'draft');

        $request = new Request();
        $request->attributes->set('_route', Route::CONTENT_TYPE);
        $request->attributes->set('_route_params', ['slug' => SampleWithSlugController::SLUG]);

        $listener($event = new ControllerEvent(
            TestKernel::create([], self::class, static fn () => ''),
            static fn () => '',
            $request,
            KernelInterface::MAIN_REQUEST,
        ));

        self::assertSame(SampleWithSlugController::class, $event->getController()::class);
        self::assertSame(SampleContentType::class, $request->attributes->get('_storyblok_content_type'));
        self::assertNotNull($storage->getContentType());
    }

    #[Test]
    public function resolvesControllerWithLanguagePrefixedFullSlugWithoutLocalizedSlugAppInstalled(): void
    {
        $response = new StoryResponse([
            'story' => [
                'content' => [
                    'component' => SampleContentType::type(),
                ],
                'default_full_slug' => null,
                'full_slug' => 'en/'.SampleWithSlugController::SLUG,
                'lang' => 'en',
            ],
            'cv' => 0,
            'rels' => [],
            'links' => [],
        ]);

        $slugs = [];

        $api = self::createMock(StoriesApiInterface::class);
        $api->expects($this->exactly(2))
            ->method('bySlug')
            ->willReturnCallback(static function (string $slug) use (&$slugs, $response): StoryResponse {
                $slugs[] = $slug;

                return $response;
            });

        $container = new Container();
        $container->set(SampleController::class, new SampleController());
        $container->set(SampleWithSlugController::class, new SampleWithSlugController());

        $registry = new ContentTypeControllerRegistry();
        $registry->add(new ContentTypeControllerDefinition(SampleController::class, SampleContentType::class, 'sample_content_type'));
        $registry->add(new ContentTypeControllerDefinition(
            SampleWithSlugController::class,
            SampleContentType::class,
            'sample_content_type',
            '/'.SampleWithSlugController::SLUG,
            resolveLinks: new ResolveLinks(type: LinkType::Link),
        ));

        $storage = new ContentTypeStorage();

        $listener = new ResolveControllerListener($api, $container, $registry, $storage, new NullLogger(), 'draft');

        $request = new Request();
        $request->setLocale('en');
        $request->attributes->set('_route', Route::CONTENT_TYPE);
        $request->attributes->set('_route_params', ['slug' => SampleWithSlugController::SLUG]);

        $listener($event = new ControllerEvent(
            TestKernel::create([], self::class, static fn () => ''),
            static fn () => '',
            $request,
            KernelInterface::MAIN_REQUEST,
        ));

        self::assertSame([\rtrim(SampleWithSlugController::SLUG, '/'), SampleWithSlugController::SLUG], $slugs);
        self::assertSame(SampleWithSlugController::class, $event->getController()::class);
        self::assertSame(SampleContentType::class, $request->attributes->get('_storyblok_content_type'));
        self::assertNotNull($storage->getContentType());
    }

    /**
     * @param array<string, mixed> $story
     */
    #[DataProvider('provideStorySlugCases')]
    #[Test]
    public function usesCorrectSlugForSecondFetch(string $expectedSlug, array $story): void
    {
        $response = new StoryResponse([
            'story' => [
                'content' => [
                    'component' => SampleContentType::type(),
                ],
                ...$story,
            ],
            'cv' => 0,
            'rels' => [],
            'links' => [],
        ]);

        $slugs = [];

        $api = self::createMock(StoriesApiInterface::class);
        $api->expects($this->exactly(2))
            ->method('bySlug')
            ->willReturnCallback(static function (string $slug) use (&$slugs, $response): StoryResponse {
                $slugs[] = $slug;

                return $response;
            });

        $container = new Container();
        $container->set(SampleController::class, new SampleController());

        $registry = new ContentTypeControllerRegistry();
        $registry->add(new ContentTypeControllerDefinition(
            SampleController::class,
            SampleContentType::class,
            'sample_content_type',
            resolveLinks: new ResolveLinks(type: LinkType::Link),
        ));

        $storage = new ContentTypeStorage();

        $listener = new ResolveControllerListener($api, $container, $registry, $storage, new NullLogger(), 'draft');

        $request = new Request();
        $request->attributes->set('_route', Route::CONTENT_TYPE);
        $request->attributes->set('_route_params', ['slug' => 'requested-slug']);

        $listener(new ControllerEvent(
            TestKernel::create([], self::class, static fn () => ''),
            static fn () => '',
            $request,
            KernelInterface::MAIN_REQUEST,
        ));

        self::assertSame(['requested-slug', $expectedSlug], $slugs);
        self::assertNotNull($storage->getContentType());
    }

    /**
     * @return iterable<string, array{string, array<string, mixed>}>
     */
    public static function provideStorySlugCases(): iterable
    {
        yield 'translatable slugs app installed, default language' => ['about-us', [
            'default_full_slug' => 'about-us',
            'full_slug' => 'about-us',
            'lang' => 'default',
        ]];

        yield 'translatable slugs app installed, language prefixed full_slug' => ['about-us', [
            'default_full_slug' => 'about-us',
            'full_slug' => 'en/ueber-uns',
            'lang' => 'en',
        ]];

        yield 'no translatable slugs app, default language' => ['about-us', [
            'default_full_slug' => null,
            'full_slug' => 'about-us',
            'lang' => 'default',
        ]];

        yield 'no translatable slugs app, language prefixed full_slug' => ['about-us', [
            'default_full_slug' => null,
            'full_slug' => 'en/about-us',
            'lang' => 'en',
        ]];

        yield 'no translatable slugs app, language prefixed nested full_slug' => ['folder/about-us', [
            'default_full_slug' => null,
            'full_slug' => 'en/folder/about-us',
            'lang' => 'en',
        ]];

        yield 'no translatable slugs app, unprefixed full_slug for non-default language' => ['about-us', [
            'default_full_slug' => null,
            'full_slug' => 'about-us',
            'lang' => 'en',
        ]];

        yield 'no translatable slugs app, slug segment equals language code' => ['en/en-page', [
            'default_full_slug' => 'en/en-page',
            'full_slug' => 'en/en-page',
            'lang' => 'default',
        ]];

        yield 'no translatable slugs app, missing lang key' => ['about-us', [
            'default_full_slug' => null,
            'full_slug' => 'about-us',
        ]];
    }

    #[Test]
    public function isNotMainRequest(): void
    {
        $api = self::createMock(StoriesApiInterface::class);
        $api->expects($this->never())
            ->method('bySlug');

        $listener = new ResolveControllerListener($api, new Container(), new ContentTypeControllerRegistry(), $storage = new ContentTypeStorage(), new NullLogger(), 'draft');

        $listener($event = new ControllerEvent(
            TestKernel::create([], self::class, static fn () => ''),
            static fn () => '',
            $request = new Request(),
            KernelInterface::SUB_REQUEST,
        ));

        self::assertSame('Closure', $event->getController()::class);
        self::assertFalse($request->attributes->has('_storyblok_content_type'));
        self::assertNull($storage->getContentType());
    }

    #[Test]
    public function routeAttributeIsNotContentTypeRoute(): void
    {
        $api = self::createMock(StoriesApiInterface::class);
        $api->expects($this->never())
            ->method('bySlug');

        $listener = new ResolveControllerListener($api, new Container(), new ContentTypeControllerRegistry(), $storage = new ContentTypeStorage(), new NullLogger(), 'draft');

        $request = new Request();
        $request->attributes->set('_route', Route::WEBHOOK);

        $listener($event = new ControllerEvent(
            TestKernel::create([], self::class, static fn () => ''),
            static fn () => '',
            $request,
            KernelInterface::MAIN_REQUEST,
        ));

        self::assertSame('Closure', $event->getController()::class);
        self::assertFalse($request->attributes->has('_storyblok_content_type'));
        self::assertNull($storage->getContentType());
    }

    #[Test]
    public function routeParamsAttributeHasNoSlug(): void
    {
        $api = self::createMock(StoriesApiInterface::class);
        $api->expects($this->never())
            ->method('bySlug');

        $listener = new ResolveControllerListener($api, new Container(), new ContentTypeControllerRegistry(), $storage = new ContentTypeStorage(), new NullLogger(), 'draft');

        $request = new Request();
        $request->attributes->set('_route', Route::CONTENT_TYPE);
        $request->attributes->set('_route_params', []);

        $listener($event = new ControllerEvent(
            TestKernel::create([], self::class, static fn () => ''),
            static fn () => '',
            $request,
            KernelInterface::MAIN_REQUEST,
        ));

        self::assertSame('Closure', $event->getController()::class);
        self::assertFalse($request->attributes->has('_storyblok_content_type'));
        self::assertNull($storage->getContentType());
    }

    #[Test]
    public function bySlugThrowsException(): void
    {
        $api = self::createMock(StoriesApiInterface::class);
        $api->expects($this->once())
            ->method('bySlug')
            ->willThrowException(new \InvalidArgumentException());

        $listener = new ResolveControllerListener($api, new Container(), new ContentTypeControllerRegistry(), new ContentTypeStorage(), new NullLogger(), 'draft');

        $request = new Request();
        $request->attributes->set('_route', Route::CONTENT_TYPE);
        $request->attributes->set('_route_params', ['slug' => self::faker()->slug()]);

        self::expectException(StoryNotFoundException::class);

        $listener(new ControllerEvent(
            TestKernel::create([], self::class, static fn () => ''),
            static fn () => '',
            $request,
            KernelInterface::MAIN_REQUEST,
        ));
    }

    #[Test]
    public function resolvesControllerThrowsInvalidStoryExceptionWhenContentTypeCanNotBeConstructed(): void
    {
        $api = self::createMock(StoriesApiInterface::class);
        $api->expects($this->once())
            ->method('bySlug')
            ->willReturn(new StoryResponse([
                'story' => [
                    'content' => [
                        'component' => SampleContentType::type(),
                    ],
                    'default_full_slug' => SampleWithSlugController::SLUG,
                    'full_slug' => SampleWithSlugController::SLUG,
                ],
                'cv' => 0,
                'rels' => [],
                'links' => [],
            ]));

        $container = new Container();
        $container->set(SampleController::class, new SampleController());

        $registry = new ContentTypeControllerRegistry();
        $registry->add(new ContentTypeControllerDefinition(SampleController::class, FailingContentType::class, 'sample_content_type'));

        $storage = new ContentTypeStorage();

        $listener = new ResolveControllerListener($api, $container, $registry, $storage, new NullLogger(), 'draft');

        $request = new Request();
        $request->attributes->set('_route', Route::CONTENT_TYPE);
        $request->attributes->set('_route_params', ['slug' => self::faker()->slug()]);

        self::expectException(InvalidStoryException::class);

        $listener(new ControllerEvent(
            TestKernel::create([], self::class, static fn () => ''),
            static fn () => '',
            $request,
            KernelInterface::MAIN_REQUEST,
        ));
    }

    #[Test]
    public function noop(): void
    {
        self::expectException(\LogicException::class);
        self::expectExceptionMessage('This method should never be called. This method is only used for the route definition.');

        ResolveControllerListener::noop();
    }

    #[Test]
    public function resolvesControllerWithResolveRelations(): void
    {
        $api = self::createMock(StoriesApiInterface::class);
        $api->expects($this->exactly(2))
            ->method('bySlug')
            ->willReturn(new StoryResponse([
                'story' => [
                    'content' => [
                        'component' => SampleContentType::type(),
                    ],
                    'default_full_slug' => SampleWithSlugController::SLUG,
                    'full_slug' => SampleWithSlugController::SLUG,
                ],
                'cv' => 0,
                'rels' => [],
                'links' => [],
            ]));

        $container = new Container();
        $container->set(SampleController::class, new SampleController());

        $registry = new ContentTypeControllerRegistry();
        $registry->add(new ContentTypeControllerDefinition(
            SampleController::class,
            SampleContentType::class,
            'sample_content_type',
            null,
            new RelationCollection(['component.field']),
        ));

        $storage = new ContentTypeStorage();

        $listener = new ResolveControllerListener($api, $container, $registry, $storage, new NullLogger(), 'draft');

        $request = new Request();
        $request->attributes->set('_route', Route::CONTENT_TYPE);
        $request->attributes->set('_route_params', ['slug' => self::faker()->slug()]);

        $listener($event = new ControllerEvent(
            TestKernel::create([], self::class, static fn () => ''),
            static fn () => '',
            $request,
            KernelInterface::MAIN_REQUEST,
        ));

        self::assertSame(SampleController::class, $event->getController()::class);
        self::assertSame(SampleContentType::class, $request->attributes->get('_storyblok_content_type'));
        self::assertNotNull($storage->getContentType());
    }

    #[Test]
    public function resolvesControllerWithResolveLinks(): void
    {
        $api = self::createMock(StoriesApiInterface::class);
        $api->expects($this->exactly(2))
            ->method('bySlug')
            ->willReturn(new StoryResponse([
                'story' => [
                    'content' => [
                        'component' => SampleContentType::type(),
                    ],
                    'default_full_slug' => SampleWithSlugController::SLUG,
                    'full_slug' => SampleWithSlugController::SLUG,
                ],
                'cv' => 0,
                'rels' => [],
                'links' => [],
            ]));

        $container = new Container();
        $container->set(SampleController::class, new SampleController());

        $registry = new ContentTypeControllerRegistry();
        $registry->add(new ContentTypeControllerDefinition(
            SampleController::class,
            SampleContentType::class,
            'sample_content_type',
            null,
            new RelationCollection(),
            new ResolveLinks(LinkType::Story),
        ));

        $storage = new ContentTypeStorage();

        $listener = new ResolveControllerListener($api, $container, $registry, $storage, new NullLogger(), 'draft');

        $request = new Request();
        $request->attributes->set('_route', Route::CONTENT_TYPE);
        $request->attributes->set('_route_params', ['slug' => self::faker()->slug()]);

        $listener($event = new ControllerEvent(
            TestKernel::create([], self::class, static fn () => ''),
            static fn () => '',
            $request,
            KernelInterface::MAIN_REQUEST,
        ));

        self::assertSame(SampleController::class, $event->getController()::class);
        self::assertSame(SampleContentType::class, $request->attributes->get('_storyblok_content_type'));
        self::assertNotNull($storage->getContentType());
    }

    #[Test]
    public function resolvesControllerWithResolveRelationsAndResolveLinks(): void
    {
        $api = self::createMock(StoriesApiInterface::class);
        $api->expects($this->exactly(2))
            ->method('bySlug')
            ->willReturn(new StoryResponse([
                'story' => [
                    'content' => [
                        'component' => SampleContentType::type(),
                    ],
                    'default_full_slug' => SampleWithSlugController::SLUG,
                    'full_slug' => SampleWithSlugController::SLUG,
                ],
                'cv' => 0,
                'rels' => [],
                'links' => [],
            ]));

        $container = new Container();
        $container->set(SampleController::class, new SampleController());

        $registry = new ContentTypeControllerRegistry();
        $registry->add(new ContentTypeControllerDefinition(
            SampleController::class,
            SampleContentType::class,
            'sample_content_type',
            null,
            new RelationCollection(['component.field']),
            new ResolveLinks(LinkType::Url),
        ));

        $storage = new ContentTypeStorage();

        $listener = new ResolveControllerListener($api, $container, $registry, $storage, new NullLogger(), 'draft');

        $request = new Request();
        $request->attributes->set('_route', Route::CONTENT_TYPE);
        $request->attributes->set('_route_params', ['slug' => self::faker()->slug()]);

        $listener($event = new ControllerEvent(
            TestKernel::create([], self::class, static fn () => ''),
            static fn () => '',
            $request,
            KernelInterface::MAIN_REQUEST,
        ));

        self::assertSame(SampleController::class, $event->getController()::class);
        self::assertSame(SampleContentType::class, $request->attributes->get('_storyblok_content_type'));
        self::assertNotNull($storage->getContentType());
    }

    #[Test]
    public function resolvesControllerWithoutResolveRelationsAndResolveLinksCallsApiOnce(): void
    {
        $api = self::createMock(StoriesApiInterface::class);
        $api->expects($this->once())
            ->method('bySlug')
            ->willReturn(new StoryResponse([
                'story' => [
                    'content' => [
                        'component' => SampleContentType::type(),
                    ],
                    'default_full_slug' => SampleWithSlugController::SLUG,
                    'full_slug' => SampleWithSlugController::SLUG,
                ],
                'cv' => 0,
                'rels' => [],
                'links' => [],
            ]));

        $container = new Container();
        $container->set(SampleController::class, new SampleController());

        $registry = new ContentTypeControllerRegistry();
        $registry->add(new ContentTypeControllerDefinition(
            SampleController::class,
            SampleContentType::class,
            'sample_content_type',
            null,
            new RelationCollection(),
            new ResolveLinks(),
        ));

        $storage = new ContentTypeStorage();

        $listener = new ResolveControllerListener($api, $container, $registry, $storage, new NullLogger(), 'draft');

        $request = new Request();
        $request->attributes->set('_route', Route::CONTENT_TYPE);
        $request->attributes->set('_route_params', ['slug' => self::faker()->slug()]);

        $listener($event = new ControllerEvent(
            TestKernel::create([], self::class, static fn () => ''),
            static fn () => '',
            $request,
            KernelInterface::MAIN_REQUEST,
        ));

        self::assertSame(SampleController::class, $event->getController()::class);
        self::assertSame(SampleContentType::class, $request->attributes->get('_storyblok_content_type'));
        self::assertNotNull($storage->getContentType());
    }

    #[Test]
    public function resolvesControllerWithResolveRelationsThrowsStoryNotFoundExceptionOnSecondApiCall(): void
    {
        $callCount = 0;
        $api = self::createMock(StoriesApiInterface::class);
        $api->expects($this->exactly(2))
            ->method('bySlug')
            ->willReturnCallback(static function () use (&$callCount): StoryResponse {
                ++$callCount;

                if (1 === $callCount) {
                    return new StoryResponse([
                        'story' => [
                            'content' => [
                                'component' => SampleContentType::type(),
                            ],
                            'default_full_slug' => SampleWithSlugController::SLUG,
                            'full_slug' => SampleWithSlugController::SLUG,
                        ],
                        'cv' => 0,
                        'rels' => [],
                        'links' => [],
                    ]);
                }

                throw new class() extends \Exception implements ClientExceptionInterface {
                    public function getResponse(): ResponseInterface
                    {
                        throw new \LogicException('Not implemented');
                    }
                };
            });

        $container = new Container();
        $container->set(SampleController::class, new SampleController());

        $registry = new ContentTypeControllerRegistry();
        $registry->add(new ContentTypeControllerDefinition(
            SampleController::class,
            SampleContentType::class,
            'sample_content_type',
            null,
            new RelationCollection(['component.field']),
        ));

        $storage = new ContentTypeStorage();

        $listener = new ResolveControllerListener($api, $container, $registry, $storage, new NullLogger(), 'draft');

        $request = new Request();
        $request->attributes->set('_route', Route::CONTENT_TYPE);
        $request->attributes->set('_route_params', ['slug' => self::faker()->slug()]);

        self::expectException(StoryNotFoundException::class);

        $listener(new ControllerEvent(
            TestKernel::create([], self::class, static fn () => ''),
            static fn () => '',
            $request,
            KernelInterface::MAIN_REQUEST,
        ));
    }
}

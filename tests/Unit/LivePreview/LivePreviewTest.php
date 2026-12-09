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

namespace Storyblok\Bundle\Tests\Unit\LivePreview;

use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\TestCase;
use Storyblok\Api\Domain\Value\Resolver\Relation;
use Storyblok\Api\Domain\Value\Resolver\RelationCollection;
use Storyblok\Api\Resolver\StoryResolver;
use Storyblok\Api\Response\StoryResponse;
use Storyblok\Bundle\ContentType\ContentTypeControllerDefinition;
use Storyblok\Bundle\LivePreview\LivePreview;
use Storyblok\Bundle\Tests\Double\ContentType\SampleContentType;
use Storyblok\Bundle\Tests\Double\Controller\SampleController;
use Symfony\Component\HttpFoundation\Request;

final class LivePreviewTest extends TestCase
{
    private const string SPACE_ID = '297101026980914';

    #[Test]
    public function postedStoryReturnsTheStoryOfALivePreviewRequest(): void
    {
        $story = (new LivePreview('draft'))->postedStory(self::request());

        self::assertIsArray($story);
        self::assertSame('home', $story['full_slug']);
        self::assertSame('Edited', $story['content']['body'][0]['headline']);
    }

    #[Test]
    public function postedStoryAddsTheSpaceToEditables(): void
    {
        $story = (new LivePreview('draft'))->postedStory(self::request());

        self::assertIsArray($story);
        self::assertSame(
            '<!--#storyblok#{"name":"teaser","uid":"f45f990e-fa01-4098-bf1b-8ffa7317990a","id":"1","space":"297101026980914"}-->',
            $story['content']['body'][0]['_editable'],
        );
        self::assertSame(
            '<!--#storyblok#{"name":"feature","uid":"45d92c37-e848-4807-a091-8b40439db3f6","id":"1","space":"297101026980914"}-->',
            $story['content']['body'][1]['columns'][0]['_editable'],
        );
    }

    #[Test]
    public function postedStoryKeepsTheSpaceOfEditables(): void
    {
        $editable = '<!--#storyblok#{"name":"teaser","space":"1","uid":"f45f990e-fa01-4098-bf1b-8ffa7317990a","id":"1"}-->';

        $story = (new LivePreview('draft'))->postedStory(self::request(story: [
            'full_slug' => 'home',
            'content' => [
                'component' => 'page',
                'body' => [['component' => 'teaser', '_editable' => $editable]],
            ],
        ]));

        self::assertIsArray($story);
        self::assertSame($editable, $story['content']['body'][0]['_editable']);
    }

    #[Test]
    public function postedStoryAcceptsAJsonContentTypeWithParameters(): void
    {
        $request = self::request();
        $request->headers->set('Content-Type', 'Application/JSON; charset=utf-8');

        self::assertIsArray((new LivePreview('draft'))->postedStory($request));
    }

    #[Test]
    public function postedStoryAcceptsARequestWithoutSecFetchSite(): void
    {
        $request = self::request();
        $request->headers->remove('Sec-Fetch-Site');

        self::assertIsArray((new LivePreview('draft'))->postedStory($request));
    }

    #[Test]
    public function postedStoryReturnsNullForThePublishedVersion(): void
    {
        self::assertNull((new LivePreview('published'))->postedStory(self::request()));
    }

    #[DataProvider('invalidRequests')]
    #[Test]
    public function postedStoryReturnsNullForOtherRequests(Request $request): void
    {
        self::assertNull((new LivePreview('draft'))->postedStory($request));
    }

    /**
     * @return iterable<string, array{Request}>
     */
    public static function invalidRequests(): iterable
    {
        yield 'GET request' => [self::request(method: 'GET')];
        yield 'no _storyblok parameter' => [self::request(query: ['_storyblok_c' => 'page', '_storyblok_tk' => ['space_id' => self::SPACE_ID]])];
        yield 'no _storyblok_c parameter' => [self::request(query: ['_storyblok' => '1', '_storyblok_tk' => ['space_id' => self::SPACE_ID]])];
        yield 'no space ID' => [self::request(query: ['_storyblok' => '1', '_storyblok_c' => 'page'])];
        yield 'empty space ID' => [self::request(query: ['_storyblok' => '1', '_storyblok_c' => 'page', '_storyblok_tk' => ['space_id' => '']])];
        yield 'form content type' => [self::request(headers: ['Content-Type' => 'application/x-www-form-urlencoded'])];
        yield 'plain text content type' => [self::request(headers: ['Content-Type' => 'text/plain'])];
        yield 'cross-site request' => [self::request(headers: ['Sec-Fetch-Site' => 'cross-site'])];
        yield 'same-site request' => [self::request(headers: ['Sec-Fetch-Site' => 'same-site'])];
        yield 'invalid JSON' => [self::request(body: '{')];
        yield 'no story' => [self::request(body: '{"foo":"bar"}')];
        yield 'story without content' => [self::request(story: ['full_slug' => 'home'])];
        yield 'story without component' => [self::request(story: ['full_slug' => 'home', 'content' => ['body' => []]])];
    }

    #[Test]
    public function mergeReplacesTheFieldsOfTheSavedStory(): void
    {
        $merged = (new LivePreview('draft'))->merge(
            ['id' => 1, 'name' => 'Home', 'default_full_slug' => 'home', 'content' => ['component' => 'page', 'title' => 'Saved']],
            ['id' => 1, 'content' => ['component' => 'page', 'title' => 'Edited']],
            self::response(),
            self::definition(),
        );

        self::assertSame(
            ['id' => 1, 'name' => 'Home', 'default_full_slug' => 'home', 'content' => ['component' => 'page', 'title' => 'Edited']],
            $merged,
        );
    }

    #[Test]
    public function mergeIgnoresAStoryWithAnotherId(): void
    {
        $saved = ['id' => 1, 'content' => ['component' => 'page', 'title' => 'Saved']];

        $merged = (new LivePreview('draft'))->merge(
            $saved,
            ['id' => 2, 'content' => ['component' => 'page', 'title' => 'Edited']],
            self::response(),
            self::definition(),
        );

        self::assertSame($saved, $merged);
    }

    #[Test]
    public function mergeResolvesRelationsWithTheRelationsOfTheSavedStory(): void
    {
        $article = ['uuid' => '13421fda-b8ba-4da6-9dd9-a7608b2369d4', 'name' => 'Article', 'full_slug' => 'article'];

        $merged = (new LivePreview('draft', new StoryResolver(), resolveRelations: true))->merge(
            ['id' => 1, 'content' => ['component' => 'page']],
            ['id' => 1, 'content' => ['component' => 'page', 'articles' => [$article['uuid']]]],
            self::response(rels: [$article]),
            self::definition(new RelationCollection([new Relation('page.articles')])),
        );

        self::assertSame([$article], $merged['content']['articles']);
    }

    #[Test]
    public function mergeDoesNotResolveRelationsWhenAutoResolveIsDisabled(): void
    {
        $article = ['uuid' => '13421fda-b8ba-4da6-9dd9-a7608b2369d4', 'name' => 'Article', 'full_slug' => 'article'];

        $merged = (new LivePreview('draft', new StoryResolver(), resolveRelations: false))->merge(
            ['id' => 1, 'content' => ['component' => 'page']],
            ['id' => 1, 'content' => ['component' => 'page', 'articles' => [$article['uuid']]]],
            self::response(rels: [$article]),
            self::definition(new RelationCollection([new Relation('page.articles')])),
        );

        self::assertSame([$article['uuid']], $merged['content']['articles']);
    }

    /**
     * @param array<string, mixed>  $query
     * @param array<string, string> $headers
     * @param array<string, mixed>  $story
     */
    private static function request(
        string $method = 'POST',
        array $query = ['_storyblok' => '1', '_storyblok_c' => 'page', '_storyblok_tk' => ['space_id' => self::SPACE_ID]],
        array $headers = [],
        array $story = [],
        ?string $body = null,
    ): Request {
        $story = [] !== $story ? $story : [
            'id' => 1,
            'full_slug' => 'home',
            'content' => [
                'component' => 'page',
                'body' => [
                    [
                        'component' => 'teaser',
                        'headline' => 'Edited',
                        '_editable' => '<!--#storyblok#{"name": "teaser", "uid": "f45f990e-fa01-4098-bf1b-8ffa7317990a", "id": "1"}-->',
                    ],
                    [
                        'component' => 'grid',
                        'columns' => [
                            [
                                'component' => 'feature',
                                '_editable' => '<!--#storyblok#{"name": "feature", "uid": "45d92c37-e848-4807-a091-8b40439db3f6", "id": "1"}-->',
                            ],
                        ],
                    ],
                ],
            ],
        ];

        $request = Request::create('/home?'.\http_build_query($query), $method, content: $body ?? \json_encode(['story' => $story], \JSON_THROW_ON_ERROR));
        $request->headers->add(\array_merge(['Content-Type' => 'application/json', 'Sec-Fetch-Site' => 'same-origin'], $headers));

        return $request;
    }

    /**
     * @param list<array<string, mixed>> $rels
     */
    private static function response(array $rels = []): StoryResponse
    {
        return new StoryResponse([
            'story' => [],
            'cv' => 0,
            'rels' => $rels,
            'links' => [],
        ]);
    }

    private static function definition(RelationCollection $relations = new RelationCollection()): ContentTypeControllerDefinition
    {
        return new ContentTypeControllerDefinition(SampleController::class, SampleContentType::class, 'sample_content_type', resolveRelations: $relations);
    }
}

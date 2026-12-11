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

namespace Storyblok\Bundle\Tests\Unit;

use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\TestCase;
use Storyblok\Bundle\Block\BlockRegistry;
use Storyblok\Bundle\StoryblokBundle;
use Storyblok\Bundle\Tests\Double\Block\EditableBlock;
use Symfony\Component\DependencyInjection\ContainerBuilder;
use Symfony\Component\DependencyInjection\Definition;

final class StoryblokBundleTest extends TestCase
{
    protected function setUp(): void
    {
        BlockRegistry::$blocks = [];
    }

    protected function tearDown(): void
    {
        BlockRegistry::$blocks = [];
    }

    #[Test]
    public function bootPopulatesBlockRegistry(): void
    {
        $container = new ContainerBuilder();
        $container->setDefinition(
            BlockRegistry::class,
            (new Definition(BlockRegistry::class))
                ->setPublic(true)
                ->addMethodCall('add', [[
                    'className' => EditableBlock::class,
                    'name' => 'editable_block',
                    'template' => 'blocks/editable_block.html.twig',
                ]]),
        );
        $container->compile();

        $bundle = new StoryblokBundle();
        $bundle->setContainer($container);

        self::assertEmpty(BlockRegistry::$blocks);

        $bundle->boot();

        self::assertSame(EditableBlock::class, BlockRegistry::byName('editable_block')->className);
    }

    #[Test]
    public function bootDoesNotFailWithoutBlockRegistry(): void
    {
        $container = new ContainerBuilder();
        $container->compile();

        $bundle = new StoryblokBundle();
        $bundle->setContainer($container);
        $bundle->boot();

        self::assertEmpty(BlockRegistry::$blocks);
    }
}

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

namespace Storyblok\Bundle;

use Storyblok\Bundle\Block\BlockRegistry;
use Storyblok\Bundle\DependencyInjection\StoryblokExtension;
use Symfony\Component\DependencyInjection\ContainerBuilder;
use Symfony\Component\DependencyInjection\Loader\Configurator\ContainerConfigurator;
use Symfony\Component\HttpKernel\Bundle\AbstractBundle;

/**
 * @author Silas Joisten <silasjoisten@proton.me>
 */
final class StoryblokBundle extends AbstractBundle
{
    public function prependExtension(ContainerConfigurator $container, ContainerBuilder $builder): void
    {
        $builder->registerExtension(new StoryblokExtension());
    }

    /**
     * Blocks are registered in the static BlockRegistry::$blocks through method calls on the
     * BlockRegistry service, so the registry is only populated once that service is created.
     *
     * Content types resolve their blocks via ValueObjectTrait::Blocks() before any template is
     * rendered. Relying on the Twig extensions to create the registry as a side effect breaks as
     * soon as they are lazy (e.g. symfony/twig-bundle >= 8.2), so create it explicitly on boot.
     */
    public function boot(): void
    {
        if ($this->container?->has(BlockRegistry::class)) {
            $this->container->get(BlockRegistry::class);
        }
    }
}

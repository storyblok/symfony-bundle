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

use Storyblok\Bundle\Block\Renderer\RendererInterface;
use Twig\Extension\AbstractExtension;
use Twig\TwigFilter;

final class BlockExtension extends AbstractExtension
{
    public function __construct(
        private readonly RendererInterface $renderer,
    ) {
    }

    /**
     * @return TwigFilter[]
     */
    public function getFilters(): array
    {
        return [
            new TwigFilter('render_block', $this->renderer->render(...), ['is_safe' => ['html']]),
        ];
    }
}

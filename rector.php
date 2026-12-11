<?php

declare(strict_types=1);

/**
 * This file is part of DOCtor-RST.
 *
 * (c) Oskar Stark <oskarstark@googlemail.com>
 *
 * For the full copyright and license information, please view the LICENSE
 * file that was distributed with this source code.
 */
use Rector\Config\RectorConfig;
use Rector\PHPUnit\CodeQuality\Rector\Class_\PreferPHPUnitSelfCallRector;
use Rector\PHPUnit\CodeQuality\Rector\Class_\PreferPHPUnitThisCallRector;
use Rector\PHPUnit\CodeQuality\Rector\ClassMethod\ReplaceTestAnnotationWithPrefixedFunctionRector;
use Rector\ValueObject\PhpVersion;

return RectorConfig::configure()
    ->withParallel()
    ->withPaths([
        __DIR__.'/.php-cs-fixer.dist.php',
        __DIR__.'/rector.php',
        __DIR__.'/src',
        __DIR__.'/tests',
    ])
    ->withPhpVersion(PhpVersion::PHP_83)
    ->withImportNames(importShortClasses: false)
    ->withPHPStanConfigs([
        getcwd().'/phpstan.neon.dist',
        'vendor/phpstan/phpstan-webmozart-assert/extension.neon',
    ])
    ->withPhpSets(php83: true)
    ->withComposerBased(phpunit: true)
    ->withPreparedSets(
        phpunitCodeQuality: true,
        symfonyCodeQuality: true,
    )
    ->withSkip([
        PreferPHPUnitThisCallRector::class,
        ReplaceTestAnnotationWithPrefixedFunctionRector::class,
        __DIR__.'/src/Maker/templates',
    ])
    ->withRules([
        PreferPHPUnitSelfCallRector::class,
    ]);

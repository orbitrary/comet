<?php

declare(strict_types=1);

namespace Grav\Theme;

use Grav\Common\Grav;

require_once Grav::instance()['locator']->findResource('themes://aurora/aurora.php');
require_once __DIR__ . '/src/Comet.php';

// Admin can load Comet's settings before it creates a theme instance.
$config = Grav::instance()['config'];
$config->joinDefaults('themes.comet', (array)$config->get('themes.aurora', []));
Comet::registerArtworkOptions();

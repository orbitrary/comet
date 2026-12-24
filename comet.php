<?php

declare(strict_types=1);

namespace Grav\Theme;

use Grav\Common\Grav;

require_once Grav::instance()['locator']->findResource('themes://aurora/aurora.php');
require_once __DIR__ . '/src/Comet.php';

Comet::registerArtworkOptions();

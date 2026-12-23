<?php
declare(strict_types=1);

namespace Grav\Theme;

use Grav\Common\Grav;
use Grav\Common\Config\Config;

require_once Grav::instance()['locator']->findResource('themes://aurora/aurora.php');

final class Comet extends Aurora
{
    protected const BRAND = 'assets/brand/orbitrary';

    public function __construct(Grav $grav, Config $config, $name)
    {
        $config->joinDefaults("themes.$name", (array)$config->get('themes.aurora', []));
        parent::__construct($grav, $config, $name);
    }

    protected function artwork(): string
    {
        return __DIR__;
    }
}

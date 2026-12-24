<?php

declare(strict_types=1);

namespace Grav\Theme;

use Grav\Common\Grav;
use Grav\Common\Config\Config;

final class Comet extends Aurora
{
    protected const OWNER = 'comet';
    protected const CHARACTER = [
        'role' => 'comet',
        'illustrations' => 'comet-states',
        'animated' => 'comet/states',
        'still' => 'comet/static',
        'poses' => 'comet/poses/Animiert',
        'poseStills' => 'comet/poses/Statisch',
        'prefix' => 'Comet-',
    ];
    protected const SOURCE = __DIR__;
    protected const BRAND = 'assets/brand/orbitrary';

    public function __construct(Grav $grav, Config $config, string $name)
    {
        $config->joinDefaults("themes.$name", (array)$config->get('themes.aurora', []));
        parent::__construct($grav, $config, $name);
    }
}

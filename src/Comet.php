<?php

declare(strict_types=1);

namespace Grav\Theme;

final class Comet extends Aurora
{
    protected const OWNER = 'comet';
    protected const CHARACTER = [
        'role' => 'comet',
        'illustrations' => 'comet-states',
        'states' => 'comet/states',
        'poses' => 'comet/poses',
    ];
    protected const SOURCE = __DIR__;
}

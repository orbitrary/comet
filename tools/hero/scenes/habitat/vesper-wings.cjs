'use strict'

const {E, G, P, pine, star} = require('../../brush.cjs')

module.exports = {
  title: 'Wings at vesper',
  title_de: 'Flügel in der Dämmerung',
  alt: 'A bat spreads its wings over a ridge in front of the red evening sun.',
  alt_de: 'Über einem Bergkamm breitet eine Fledermaus vor der roten Abendsonne ihre Flügel aus.',
  ink: 'iris',
  tracks: [{layer: 'stars', effect: 'opacity:.62', seconds: 11}],
  draw({a, b, d, dark, h, m, n, r, v}) {
    return E(r, 456, 107, 77, 77) +
      star(b, 347, 83, 4) +
      G('stars',
        E(n, 532, 37, 1.6, 1.6) +
        E(n, 364, 51, 1, 1) +
        E(n, 553, 71, 1.1, 1.1)
      ) +
      P(a, 'M0 202L260 175 335 128 408 173 440 156 484 171 589 108 600 112V220H0Z') +
      P(m, 'M167 220L334 162 356 155 419 182 457 172 530 176 600 117V220Z') +
      P(h, 'M169 220L384 181 464 198 521 164 600 140V220Z') +
      P(d, 'M310 220L377 198 451 211 600 157V220Z') +
      pine(h, 352, 176, 30) +
      pine(h, 364, 177, 17) +
      pine(h, 381, 180, 23) +
      pine(d, 555, 177, 53) +
      pine(d, 569, 177, 38) +
      pine(d, 582, 166, 48) +
      pine(d, 348, 207, 22) +
      P('#111F37', 'M458 110Q433 71 398 64L387 49 374 61 321 59Q347 65 352 84Q367 76 381 99Q407 89 426 128Q444 119 454 147Q462 136 470 139Q480 112 502 116Q507 91 530 87Q541 65 567 59L527 55 515 42 508 56Q482 64 473 102L472 89 464 99 455 95 446 87Z') +
      P(dark ? '#364D71' : '#6E95BC', 'M333 63L378 65 389 58 437 99 389 69 377 83 375 68ZM487 91L512 56 518 51 528 59 557 59 525 64 503 82 515 60Z') +
      P(b, 'M381 67Q401 74 422 110Q400 86 381 67ZM515 59Q496 99 487 113L491 92Z') +
      P('#76394B', 'M448 93L455 102 451 106ZM469 96L468 109 463 103Z') +
      E('#FFF7E6', 456, 110, 1.5, 1.5) +
      E('#FFF7E6', 464, 109, 1.4, 1.4) +
      P(v, 'M458 114L464 113 461 116Z')
  }
}

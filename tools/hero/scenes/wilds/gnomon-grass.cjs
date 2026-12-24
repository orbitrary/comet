'use strict'

const {E, G, L, P, star} = require('../../brush.cjs')

module.exports = {
  title: 'Grass like sundials',
  title_de: 'Gräser wie Sonnenuhren',
  alt: 'The setting sun casts long shadows from three blades of grass.',
  alt_de: 'Drei Grashalme werfen in der untergehenden Sonne lange Schatten.',
  ink: 'clay',
  tracks: [{layer: 'dust', effect: 'transform:translate(-3px,1px)', seconds: 15}],
  draw({a, b, d, h, m, n, r, u, w}) {
    return E(r, 518, 102, 57, 57) +
      G('dust',
        star(b, 355, 78, 4) +
        E(n, 409, 110, 1.3, 1.3) +
        E(n, 559, 41, 1.4, 1.4)
      ) +
      P(a, 'M0 185Q252 190 420 145Q535 149 600 113V220H0Z') +
      P(m, 'M0 215Q243 179 412 180Q486 177 600 144V220H0Z') +
      P(w, 'M0 220L294 192Q526 170 600 152V220Z') +
      P(u, 'M434 220L529 178 600 163V220Z') +
      P(h, 'M363 220L477 176 401 220ZM284 220Q390 192 475 175Q322 220 315 220ZM439 220L490 174 459 220Z') +
      P(d, 'M472 179Q452 116 420 98Q458 100 476 174Q469 108 495 67Q483 126 476 176Q504 124 532 119Q505 134 479 176Z') +
      P(b, 'M475 170L481 111 478 147Z') +
      L('#FFCE91', 0.9, 'M428 102Q453 112 468 163M488 82L478 136M481 171Q498 140 523 124')
  }
}

'use strict'

const {E, G, P, pine, ripple, star} = require('../../brush.cjs')

module.exports = {
  title: 'The inverted island',
  title_de: 'Die Insel im Spiegel',
  alt: 'A rocky island breaks up into lilac reflections beneath the sun.',
  alt_de: 'Das Spiegelbild einer Felseninsel zerfällt unter der Sonne in fliederfarbene Streifen.',
  ink: 'iris',
  tracks: [
    {layer: 'cloud', effect: 'transform:translate(-3px,1px)', seconds: 18},
    {layer: 'reflected', effect: 'transform:translateX(4px)', seconds: 13}
  ],
  draw({a, b, d, dark, h, m, p, r, v, w}) {
    return E(r, 492, 107, 67, 67) +
      G('cloud',
        ripple(p, 499, 75, 0.61) +
        ripple(p, 521, 82, 0.48) +
        star(b, 369, 72, 4)
      ) +
      P(a, 'M0 189L223 169 320 140 370 163 502 155 600 115V220H0Z') +
      P(m, 'M11 220L340 161H600V220Z') +
      P(d, 'M295 165L378 142 407 101 432 111 449 97 474 118 496 155 545 165Z') +
      P(h, 'M306 163L384 144 408 103 405 131 426 124 418 140 446 127 483 157 435 148 409 159Z') +
      pine(d, 386, 141, 32) +
      pine(d, 394, 129, 21) +
      pine(d, 457, 112, 31) +
      pine(d, 466, 122, 20) +
      pine(d, 475, 126, 25) +
      pine(d, 503, 158, 24) +
      G('reflected',
        P(dark ? '#484B84' : '#534069', 'M324 168L524 167 496 172 519 174 458 184 481 186 450 209 421 199 406 209 388 184 413 186 391 178 368 178Z') +
        ripple(v, 526, 171, 0.38) +
        ripple(v, 512, 177, 0.21) +
        ripple(v, 500, 185, 0.4) +
        ripple(v, 525, 191, 0.17) +
        ripple(m, 417, 173, 0.88) +
        ripple(m, 472, 180, 0.68) +
        ripple(m, 431, 191, 0.42) +
        ripple(m, 412, 203, 0.17)
      ) +
      P(w, 'M47 220L241 185 328 171 269 190 364 180 291 220ZM600 172L550 184 566 184 521 204 600 189Z')
  }
}

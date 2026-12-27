'use strict'

const {E, G, L, P, pine, ripple, star} = require('../../brush.cjs')

module.exports = {
  title: 'Steps into the current',
  title_de: 'Stufen in die Strömung',
  alt: 'Water cascades over three ledges beside a red and white lighthouse.',
  alt_de: 'Neben einem rot-weißen Leuchtturm stürzt Wasser über drei Felsstufen hinab.',
  ink: 'lagoon',
  tracks: [{layer: 'drops', effect: 'transform:translateY(-2px)', seconds: 11}],
  draw({a, b, d, dark, foam, h, m, n, r, u, w}) {
    return star(b, 353, 77, 5) +
      E(n, 482, 39, 1.3, 1.3) +
      E(n, 506, 67, 1.6, 1.6) +
      P(a, 'M0 205Q258 201 403 156Q514 85 600 77V220H0Z') +
      P(m, 'M0 219Q316 204 411 164Q514 117 600 110V220Z') +
      P(h, 'M142 220L396 181 454 147 525 113 600 91V220Z') +
      P(d, 'M320 220L387 188H443V157H493V124H534V92H600V220Z') +
      P(u, 'M368 198L387 188H443L458 198ZM407 170L443 157H492L516 167ZM463 136L493 124H539L550 136ZM502 104L534 92H600V99Z') +
      pine(dark ? '#6EA197' : '#28655F', 570, 94, 46) +
      pine(dark ? '#6EA197' : '#28655F', 583, 94, 60) +
      pine(dark ? '#6EA197' : '#28655F', 556, 95, 25) +
      P(r, 'M528 94L532 49 544 49 549 94Z') +
      P(b, 'M529 55H547V39H529Z') +
      P('#FFF7E6', 'M532 52V42H544V52ZM530 74H547L547 80H530Z') +
      P(r, 'M526 40L538 31 550 40Z') +
      P(u, 'M453 144L523 99 552 110 482 144ZM339 192L408 150 451 151 391 192Z') +
      P(foam, 'M522 99Q479 98 477 127L456 128Q425 129 422 157L399 158Q365 163 359 188Q333 193 320 214L373 202Q389 195 393 173L441 165Q456 163 457 139Q502 137 503 129Q502 110 522 99Z') +
      P('#FFF7E6', 'M513 99Q473 97 470 125L446 127 479 131Q476 103 513 99ZM450 130Q410 126 412 154L386 161 424 158Q424 139 450 130ZM406 161Q356 153 353 184L335 194 365 187Q370 165 406 161Z') +
      L(h, 1, 'M498 104Q487 113 489 124M439 137Q430 144 432 154M393 165Q382 167 378 183') +
      G('drops',
        E(b, 461, 116, 1.9, 1.9) +
        E(b, 457, 123, 1.2, 1.2) +
        E(b, 406, 150, 1.8, 1.8) +
        E(b, 400, 156, 1.2, 1.2) +
        E(b, 389, 176, 1.4, 1.4) +
        ripple(w, 351, 209, 0.65) +
        ripple(w, 410, 173, 0.3)
      )
  }
}

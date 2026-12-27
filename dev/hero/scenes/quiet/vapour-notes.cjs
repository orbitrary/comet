'use strict'

const {E, G, P, star} = require('../../brush.cjs')

module.exports = {
  title: 'Notes in the vapour',
  title_de: 'Spuren im Dunst',
  alt: 'A single red curve follows layers of vapour beneath the sun.',
  alt_de: 'Eine einzelne rote Kurve folgt den Dunstschichten unter der Sonne.',
  ink: 'lagoon',
  tracks: [
    {layer: 'stars', effect: 'opacity:.62', seconds: 11},
    {layer: 'wave', effect: 'transform:translateX(4px)', seconds: 16}
  ],
  draw({a, b, d, h, m, n, r}) {
    return E(r, 500, 113, 53, 53) +
      G('stars',
        star(b, 346, 84, 4) +
        E(n, 377, 106, 1, 1) +
        E(n, 550, 41, 1.5, 1.5)
      ) +
      P(a, 'M0 190C347 186 316 98 451 135Q548 166 600 82V220H0Z') +
      P(m, 'M0 220Q307 201 381 155C458 131 500 207 600 108V220Z') +
      P(h, 'M46 220Q335 200 375 175Q404 160 478 177Q547 190 600 140V220Z') +
      P(d, 'M225 220Q357 171 448 190Q538 216 600 159V220Z') +
      G('wave',
        P(r, 'M342 162Q388 123 453 150Q521 174 596 106Q533 177 454 155Q395 127 342 162Z')
      )
  }
}

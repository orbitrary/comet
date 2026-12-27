'use strict'

const {C, G, L, P, pine, star} = require('../../brush.cjs')

module.exports = {
  title: 'The sintered gate',
  title_de: 'Das gesinterte Tor',
  alt: 'A blue path disappears behind the right pillar of a fired stone arch.',
  alt_de: 'Ein blauer Weg verschwindet hinter dem rechten Pfeiler eines Torbogens aus gebrannten Steinen.',
  ink: 'clay',
  tracks: [
    {layer: 'stone', effect: 'opacity:.61', seconds: 10},
    {layer: 'motion', effect: 'opacity:.61', seconds: 10}
  ],
  draw({a, b, coral, d, frost, h, m, n, oxide, r, v, w}) {
    return C(r, 486, 126, 36) +
      star(n, 360, 68, 3) +
      C(b, 551, 46, 1) +
      P(a, 'M0 195l290-8 76-25 93-20 65-24 76-9v111H0Z') +
      P(m, 'M0 212l313-18 102-23 69-22 116-23v94Z') +
      P(d, 'M342 220l52-40 71-22 62-2 73-25v89Z') +
      P(b, 'M282 220l166-49 63-17 89-10v10l-87 11-68 29-72 26Z') +
      P(w, 'M306 220l163-42 44-13-24 12-47 15-89 28Z') +
      P(h, 'M421 199v-64l38-70 74-2 42 46 3 72-33-2-2-61-32-26-40 9-19 44 2 40Z') +
      P(r, 'M421 137l38-72 74-2-16 16-48 18-17 47Z') +
      P(v, 'M460 65l73-2 42 46-18-6-40-24Z') +
      P(oxide, 'M425 133l37-63 7 28-14 45Z') +
      P(coral, 'M491 58l15 1 4 29-8 6-10-5Z') +
      L(d, 1.5, 'M437 111l23 13m-13-32 19 14m11-41 5 25m54-22-12 24m29-4-12 14m4 34 31-1m-155 19 32-6m-31 25 31-6m93-12 29 1') +
      G('stone',
        G('motion',
          P(frost, 'M544 122 Q550 122 550 116 Q550 122 556 122 Q550 122 550 128 Q550 122 544 122Z')
        ) +
        L(coral, 1.4, 'M467 75l36-5')
      ) +
      P(d, 'M0 220l310-23 39-2 44-25 15 24-85 26Zm462 0 53-32 50-13 35-16v61Z') +
      pine(d, 390, 183, 49) +
      pine(d, 367, 190, 35) +
      pine(d, 583, 182, 56)
  }
}

'use strict'

const {C, G, L, P, star} = require('../../brush.cjs')

module.exports = {
  title: 'Airlock square',
  title_de: 'Schleusenplatz',
  alt: 'A ramp crosses a landing square and enters the red pressure lock.',
  alt_de: 'Eine Rampe führt über den Landeplatz in eine rote Druckschleuse.',
  ink: 'cobalt',
  tracks: [
    {layer: 'mast', effect: 'opacity:.52', seconds: 8},
    {layer: 'guides', effect: 'opacity:.61', seconds: 10}
  ],
  draw({a, amber, b, coral, d, dark, h, m, n, r, u, w}) {
    return C(r, 395, 99, 46) +
      star(b, 347, 55, 3) +
      C(n, 467, 24, 1) +
      C(n, 339, 80, 1) +
      P(a, 'M0 190L220 180l110-22 83-47 104-31 83 11v129H0Z') +
      P(m, 'M0 204l326-37 84-46 107-33 83 12v120Z') +
      P(h, 'M278 220l147-60 123-33 52 6v87Z') +
      P(d, 'M382 186l18-90 72-48 103 11 25 41v109l-141-15Z') +
      P(h, 'M400 96l72-48 103 11-68 44-39 49-9 42-77-8Z') +
      P(m, 'M407 100l65-45 100 8-66 39-41 13Z') +
      P(u, 'M416 104l84-11 38-22-67-11Z') +
      P(dark ? '#E5EFFD' : '#182B46', 'M468 145l48-33 73 4 11 23v58l-144-12Z') +
      P(h, 'M479 146l43-30 60 4 8 15v55l-117-13Z') +
      P(d, 'M382 185l17-75 10 5-7 54 15-6 10-48 12 4-6 35 47-21-9 12-9 35Z') +
      L(u, 1.8, 'M402 111l-7 54m34-43-6 34m38-38 36-16') +
      L(d, 2, 'M461 72l2-30m0 8 11 2m-11 5-6 3') +
      G('mast',
        C(r, 463, 42, 3)
      ) +
      P(d, 'M491 177l5-36 29-20 47 4 11 15v49Z') +
      P(r, 'M497 175l4-32 26-18 40 4 10 13v44l-9-1-2-41-6-7-31-3-18 13-4 30Z') +
      P(coral, 'M501 143l26-18 40 4-7 8-31-3Z') +
      P(u, 'M516 177l4-28 11-9 28 3 2 40Z') +
      L(d, 1.6, 'M541 141v16l-6 4v19') +
      P(b, 'M525 149l12-3v11l-13-2ZM545 147l11 1v9l-11 1Z') +
      L(w, 1.5, 'M525 150l3-1m18-1h5m21 0v15') +
      G('guides',
        C(amber, 508, 143, 1.8) +
        C(amber, 571, 138, 1.8)
      ) +
      P(dark ? '#789CBF' : '#BACDE7', 'M347 220 522 177 567 183 490 220Z') +
      P(dark ? '#203A60' : '#36577F', 'M388 220 529 179 560 183 459 220Z') +
      L(amber, 2, 'M441 211l14-4m17-5 11-3m11-3 8-2m8-3 6-2') +
      L(dark ? '#C8E6FC' : '#E9F1F8', 2, 'M425 105l50-35 42 5M534 169l15 2') +
      L(n, 1.5, 'M368 215v-12l143-34v10m-61 5v11m-39-2v11') +
      L(n, 2, 'M562 185.4v-10m-52 35v-13') +
      L(n, 1.4, 'M510 197.4L562 175.4') +
      P(w, 'M529 179l19 2-4 1-22-1Z')
  }
}

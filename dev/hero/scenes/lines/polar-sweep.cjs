'use strict'

const {C, G, L, P, T, rep, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'The polar sweep',
  title_de: 'Der Polarfächer',
  alt: 'A fine bearing needle sweeps a sector of concentric range rings.',
  alt_de: 'Eine feine Peilnadel überstreicht einen Ausschnitt aus konzentrischen Entfernungsringen.',
  ink: 'cobalt',
  tracks: [{layer: 'light', effect: 'opacity:.65', seconds: 14}],
  draw({b, l, n, p, r}) {
    return transform('translate(458 108) rotate(0) scale(1)',
        transform('translate(0 0) rotate(-21) scale(1)',
          `<ellipse rx="115" ry="53" fill="none" stroke="${n}" stroke-width="0.8"/>`
        ) +
        transform('translate(0 0) rotate(29) scale(1)',
          `<ellipse rx="117" ry="43" fill="none" stroke="${l}" stroke-width="0.8" stroke-dasharray="1 3"/>`
        ) +
        C(r, 0, 0, 69) +
        P(p, 'M0 0V-70A70 70 0 0 1 67.2-19.6Z') +
        transform('translate(0 0) rotate(0) scale(1)',
          `<ellipse rx="24" ry="24" fill="none" stroke="${p}" stroke-width="1.1"/>`
        ) +
        L(n, 1, 'M0-24A24 24 0 0 1 23.04 -6.72') +
        transform('translate(0 0) rotate(0) scale(1)',
          `<ellipse rx="43" ry="43" fill="none" stroke="${p}" stroke-width="1.1"/>`
        ) +
        L(n, 1, 'M0-43A43 43 0 0 1 41.28 -12.04') +
        transform('translate(0 0) rotate(0) scale(1)',
          `<ellipse rx="59" ry="59" fill="none" stroke="${p}" stroke-width="1.1"/>`
        ) +
        L(n, 1, 'M0-59A59 59 0 0 1 56.64 -16.52') +
        rep(24, i => T(0, 0, L(p, 1.5, i % 3 ? 'M0-68v4' : 'M0-68v8'), i * 15)) +
        transform('translate(0 0) rotate(-34) scale(1)',
          P(b, 'M-92-2H-9L93-7L108 0L93 6L-9 2H-92Z') +
          L(p, 1.2, 'M-74 0H98')
        ) +
        C(n, 0, 0, 10) +
        C(p, 0, 0, 5) +
        G('light',
          star(n, 25, -36, 6) +
          C(b, 99, 31, 5) +
          star(r, -107, -19, 6) +
          C(n, -80, 48, 1.7)
        )
      )
  }
}

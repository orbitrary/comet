'use strict'

const {C, G, L, P, star, transform} = require('../../brush.cjs')

module.exports = {
  ink: 'steel',
  tracks: [{layer: 'motion', effect: 'opacity:.61', seconds: 10}],
  draw({a, amber, b, coral, d, dark, h, m, n, oxide, r, u, v, w}) {
    return star(n, 334, 52, 3) +
      C(n, 423, 20, 1) +
      star(b, 566, 48, 3) +
      C(n, 307, 175, 1) +
      P(a, 'M192 220q176-27 408-119v13Q420 189 252 220Z') +
      P(h, 'M277 220q152-37 323-99v9q-159 62-296 90Z') +
      transform('translate(14 8) scale(.91)',
        `<ellipse fill="none" stroke="${dark ? '#475882' : '#546282'}" stroke-width="1.25" cx="487" cy="113" rx="140" ry="74" transform="rotate(-14 487 113)"/>` +
        `<ellipse fill="none" stroke="${b}" stroke-width="1.25" cx="487" cy="113" rx="128" ry="83" transform="rotate(-14 487 113)"/>` +
        `<ellipse fill="none" stroke="${v}" stroke-width="2.55" cx="487" cy="113" rx="107" ry="71" transform="rotate(-14 487 113)"/>` +
        '<g opacity="0.46">' +
          P(m, 'M349 168q39-26 67-34l-14 19-46 17Zm205-83 46-21v6l-24 13Z') +
        '</g>' +
        P(d, 'M449 169q-46-27-36-61 8-28 50-52 38-23 73-16 33 8 37 38 7 34-28 70-40 40-96 21Z') +
        P(r, 'M451 163q-41-22-35-53 7-29 50-54 42-24 71-15 30 8 35 36 4 34-32 69-39 34-89 17Z') +
        P(v, 'M421 98q16-27 46-43 41-24 70-14 28 6 33 26-21-15-55-12-51 5-94 43Z') +
        P(h, 'M419 139q30 16 63 13 38 0 81-58-9 38-40 60-37 27-72 9-27-9-32-24Z') +
        P(u, 'M448 155q39 9 65-6l27-23q-14 25-37 32-26 7-55-3Z') +
        P(oxide, 'M436 132q48 13 102-21-16 24-52 34-33 4-50-13Z') +
        P(coral, 'M437 117q45 10 85-22-17 20-55 25Z') +
        L(w, 2.4, 'M439 92q35-32 78-36m4 0 13 1') +
        L(r, 2.4, 'M358 151q22-18 47-27m144-62 28-4') +
        G('motion',
          P(b, 'M581.7 128 Q587 128 587 122.7 Q587 128 592.3 128 Q587 128 587 133.3 Q587 128 581.7 128Z') +
          C(w, 588, 128, 1.25)
        ) +
        L(amber, 1.4, 'M457 82q26-21 56-23') +
        L(m, 1.3, 'M474 168l21-2m10-4 15-7')
      )
  }
}

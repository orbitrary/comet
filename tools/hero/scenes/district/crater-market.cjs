'use strict'

const {C, G, L, P, R, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Market beneath the crater wall',
  title_de: 'Markt unter dem Kraterrand',
  alt: 'Three striped awnings shade jars and produce at a crater market.',
  alt_de: 'Auf einem Markt im Krater liegen Krüge und Früchte im Schatten dreier gestreifter Markisen.',
  ink: 'lagoon',
  tracks: [{layer: 'lamp', effect: 'opacity:.61', seconds: 10}],
  draw({a, amber, b, coral, d, dark, h, m, n, r, u, w}) {
    return C(r, 422, 110, 47) +
      star(b, 344, 86, 4) +
      C(n, 468, 41, 1.2) +
      C(n, 567, 56, 1.2) +
      P(a, 'M0 204l281-27 79-32 45-12 28 17 74-31 93-76v177H0Z') +
      P(m, 'M0 213l276-22 60-29 36 8 61-14 40-24 47 6 80-31v113H0Z') +
      P(w, 'M257 220l164-53h33l118 53Z') +
      P(h, 'M218 220l199-49-33-8-88 20-132 23-63 14Zm196-48 42-5 144 47v6Z') +
      transform('translate(390 176) scale(0.4)',
        P(d, 'M5 0v-62h4v62Zm74 0v-62h4V0Z') +
        L(h, 1.7, 'M5-36L21-53m61 17L65-53') +
        P(r, 'M6-72h10l-6.3 18v4a6.05 6.05 0 0 1-12.1 0v-4Z') +
        P('#FFF9EF', 'M16-72h10l-4.2 18v4a6.05 6.05 0 0 1-12.1 0v-4Z') +
        P(r, 'M26-72h10l-2.1 18v4a6.05 6.05 0 0 1-12.1 0v-4Z') +
        P('#FFF9EF', 'M36-72h10l0 18v4a6.05 6.05 0 0 1-12.1 0v-4Z') +
        P(r, 'M46-72h10l2.1 18v4a6.05 6.05 0 0 1-12.1 0v-4Z') +
        P('#FFF9EF', 'M56-72h10l4.2 18v4a6.05 6.05 0 0 1-12.1 0v-4Z') +
        P(r, 'M66-72h10l6.3 18v4a6.05 6.05 0 0 1-12.1 0v-4Z') +
        P('#FFF9EF', 'M76-72h10l8.4 18v4a6.05 6.05 0 0 1-12.1 0v-4Z') +
        L(n, 1.5, 'M4-73h84') +
        P(d, 'M0 0v-17h92V0Z') +
        P(h, 'M4-14h83v11H4Z') +
        L(u, 1.6, 'M6-7h78m-41-6v8') +
        P(w, 'M0-17h92v2H0Z') +
        R(b, 15, -38, 15, 21, 3) +
        R(coral, 35, -27, 30, 10)
      ) +
      transform('translate(300 192) scale(0.73)',
        P(d, 'M5 0v-62h4v62Zm74 0v-62h4V0Z') +
        L(h, 1.7, 'M5-36L21-53m61 17L65-53') +
        P(r, 'M6-72h10l-6.3 18v4a6.05 6.05 0 0 1-12.1 0v-4Z') +
        P('#FFF9EF', 'M16-72h10l-4.2 18v4a6.05 6.05 0 0 1-12.1 0v-4Z') +
        P(r, 'M26-72h10l-2.1 18v4a6.05 6.05 0 0 1-12.1 0v-4Z') +
        P('#FFF9EF', 'M36-72h10l0 18v4a6.05 6.05 0 0 1-12.1 0v-4Z') +
        P(r, 'M46-72h10l2.1 18v4a6.05 6.05 0 0 1-12.1 0v-4Z') +
        P('#FFF9EF', 'M56-72h10l4.2 18v4a6.05 6.05 0 0 1-12.1 0v-4Z') +
        P(r, 'M66-72h10l6.3 18v4a6.05 6.05 0 0 1-12.1 0v-4Z') +
        P('#FFF9EF', 'M76-72h10l8.4 18v4a6.05 6.05 0 0 1-12.1 0v-4Z') +
        L(n, 1.5, 'M4-73h84') +
        P(d, 'M0 0v-17h92V0Z') +
        P(h, 'M4-14h83v11H4Z') +
        L(u, 1.6, 'M6-7h78m-41-6v8') +
        P(w, 'M0-17h92v2H0Z') +
        C(coral, 18, -23, 6) +
        C(coral, 30, -23, 6) +
        C(coral, 42, -23, 6) +
        C(coral, 54, -23, 6) +
        C(coral, 66, -23, 6) +
        C(r, 41, -31, 5) +
        C(r, 54, -31, 5) +
        C(b, 15, -31, 4)
      ) +
      transform('translate(480 206) scale(1.34)',
        P(d, 'M5 0v-62h4v62Zm74 0v-62h4V0Z') +
        L(h, 1.7, 'M5-36L21-53m61 17L65-53') +
        P(r, 'M6-72h10l-6.3 18v4a6.05 6.05 0 0 1-12.1 0v-4Z') +
        P('#FFF9EF', 'M16-72h10l-4.2 18v4a6.05 6.05 0 0 1-12.1 0v-4Z') +
        P(r, 'M26-72h10l-2.1 18v4a6.05 6.05 0 0 1-12.1 0v-4Z') +
        P('#FFF9EF', 'M36-72h10l0 18v4a6.05 6.05 0 0 1-12.1 0v-4Z') +
        P(r, 'M46-72h10l2.1 18v4a6.05 6.05 0 0 1-12.1 0v-4Z') +
        P('#FFF9EF', 'M56-72h10l4.2 18v4a6.05 6.05 0 0 1-12.1 0v-4Z') +
        P(r, 'M66-72h10l6.3 18v4a6.05 6.05 0 0 1-12.1 0v-4Z') +
        P('#FFF9EF', 'M76-72h10l8.4 18v4a6.05 6.05 0 0 1-12.1 0v-4Z') +
        L(n, 1.5, 'M4-73h84') +
        P(d, 'M0 0v-17h92V0Z') +
        P(h, 'M4-14h83v11H4Z') +
        L(u, 1.6, 'M6-7h78m-41-6v8') +
        P(w, 'M0-17h92v2H0Z') +
        P(b, 'M19-17q-11-9 0-16v-6h10v6q11 6 0 16Z') +
        L(b, 1.7, 'M28-32q13-4 4 9') +
        L(w, 1.5, 'M17-28l2-3m-2 8h14') +
        R(coral, 49, -24, 27, 7, 1) +
        C(r, 55, -29, 5) +
        C(r, 66, -29, 5) +
        C(coral, 61, -37, 5) +
        L(dark ? '#2D517A' : '#203959', 1.6, 'M61-40q0-5 7-5-2 5-7 5') +
        G('lamp',
          R(amber, 39, -44, 6, 9, 2)
        ) +
        L(d, 1, 'M42-44v-8')
      ) +
      P(d, 'M423 190l54-4h39l-10 5Z') +
      L(d, 1.2, 'M486 108.2Q433 141 360 138.7') +
      P(r, 'M394 137.8L402 136.9 398 145Z') +
      P(d, 'M417 134.6L425 132.9 421 141Z') +
      P(b, 'M442 128.3L450 125.6 447 134.5Z')
  }
}

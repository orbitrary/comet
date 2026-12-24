'use strict'

const {C, E, G, L, P, star} = require('../../brush.cjs')

module.exports = {
  title: 'Walk of gravity',
  title_de: 'Gang der Schwerkraft',
  alt: 'A stepped walkway coils up from the ridge to a hovering red platform.',
  alt_de: 'Ein Treppenweg windet sich vom Grat zu einer schwebenden roten Plattform hinauf.',
  ink: 'iris',
  tracks: [{layer: 'field', effect: 'transform:translateY(2px)', seconds: 14}],
  draw({a, amber, b, coral, d, h, m, n, r, u, w}) {
    return C(r, 402, 111, 47) +
      C(n, 364, 49, 1) +
      star(b, 551, 27, 4) +
      P(a, 'M0 199l317-12 76-37 101-23 106-9v102H0Z') +
      P(m, 'M243 220l161-55 123-33 73 12v76Z') +
      P(h, 'M311 220l90-57 105 3 94-27v81Z') +
      P(d, 'M230 220l165-23 57-31 70-12 78 12v54Z') +
      P(d, 'M474 139l12-48 85-18-17 53-22 19Z') +
      P(h, 'M475 139l30-37 34 8-7 36Z') +
      P(r, 'M466 86l74-27 44 14v9l-76 25-42-10Z') +
      P(coral, 'M466 86l74-27 44 14-76 23Z') +
      E(amber, 528, 79, 25, 6) +
      G('field',
        C(b, 528, 50, 19) +
        star('#FFF9EF', 522, 46, 5) +
        `<ellipse fill="none" stroke="${w}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" cx="528" cy="50" rx="27" ry="8"/>`
      ) +
      P(w, 'M349 220l76-49 90-26 23-22-21-26 13-4 28 31-32 31-91 27-48 38Z') +
      L(u, 2, 'M371 206.0l30 4') +
      L(u, 2, 'M381 199.6l30 4') +
      L(u, 2, 'M391 193.2l30 4') +
      L(u, 2, 'M401 186.8l30 4') +
      L(u, 2, 'M411 180.4l30 4') +
      L(u, 2, 'M421 174.0l30 4') +
      L(u, 2, 'M454 163l17 5m2-11 16 6m5-12 13 7m7-12 11 8m-4-16 13 8m-6-16 14 8m-6-16 20 3m-20-9 12-3m-27-6 12-8')
  }
}

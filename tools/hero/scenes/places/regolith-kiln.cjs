'use strict'

const {C, G, L, P, star} = require('../../brush.cjs')

module.exports = {
  title: 'Regolith kiln',
  title_de: 'Regolithofen',
  alt: 'Smoke trails from the roof of a glowing hillside kiln.',
  alt_de: 'Rauch steigt aus dem Schornstein eines glühenden Brennofens am Hang auf.',
  ink: 'clay',
  tracks: [
    {layer: 'smoke', effect: 'transform:translateY(-3px)', seconds: 14},
    {layer: 'furnace', effect: 'opacity:.52', seconds: 8}
  ],
  draw({a, amber, b, d, dark, h, m, n, r, u, v, w}) {
    return C(r, 402, 112, 47) +
      star(n, 343, 73, 3) +
      C(b, 462, 46, 1) +
      P(a, 'M0 193q164 4 290-16l98-42 101-21 111-28v134Z') +
      P(m, 'M0 210q165 3 339-30l78-30 89 12 94-39v97Z') +
      P(d, 'M291 220l80-38 61-22 100-1 68-13v74Z') +
      P(h, 'M390 194l29-65 47-30 64-16 62 22 8 44v51l-71 20-104-5Z') +
      P(m, 'M420 132l46-32 64-17 62 22 8 44-26-16-47-19-58 16-31 30Z') +
      P(w, 'M425 130l48-30 57-17 62 22-34 5-35-9-56 19-20 20Z') +
      L(dark ? '#864F61' : '#76495B', 1.65, 'M413 161l51-36 61-15 59 19m-174 48 35-21m84-51 36 9m-80 19 30-9') +
      P(d, 'M443 197q20-48 61-59 55-15 79 42l-19 26-68 10Z') +
      P(r, 'M454 193q22-42 56-50 42-5 61 34l-22 21-51 10Z') +
      P(v, 'M474 185q23-29 51-29l22 10 10 13-24 16-47 7Z') +
      G('smoke',
        P(u, 'M511 94q25-21-7-40t-3-39q-12 15 9 24t16 38l7-21q13 14-9 38Z')
      ) +
      P(d, 'M494 115V77h44v42l-16-5Z') +
      P(h, 'M490 76h52v10h-52Z') +
      L(u, 2, 'M505 96v11m6-11v8') +
      G('furnace',
        P(amber, 'M477 195q16-10 21-33 12 9 7 19 11-2 17-25 5 18 1 27l13-10-6 21Z')
      ) +
      P(b, 'M394 210l29-31 21-6 14 14-21 19-32 12Z') +
      P(dark ? '#E5EFFD' : '#182B46', 'M417 196l8-14 18-4 6 8-26 17Z') +
      L(w, 1.4, 'M487 205l39-8m-12 11 26-8') +
      P(d, 'M0 220l291-22 83-23 52 45Z') +
      P(h, 'M365 190l17-16 20 4 5 22Z') +
      P(u, 'M365 190l17-16 20 4-17 6Z') +
      L(m, 2, 'M446 160l11 9m2-23 9 11m22-27 6 10m35-17v13m34 0-5 10m25 14-10 6')
  }
}

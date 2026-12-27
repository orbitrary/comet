'use strict'

const {C, G, L, P, R, fleck, pine, star} = require('../../brush.cjs')

module.exports = {
  title: 'The district reservoir',
  title_de: 'Das Becken im Wohnviertel',
  alt: 'A glass dome overlooks the reservoir beside a striped retaining wall.',
  alt_de: 'Eine Glaskuppel überragt das Wasserbecken neben einer gestreiften Stützmauer.',
  ink: 'fjord',
  tracks: [
    {layer: 'windows', effect: 'opacity:.61', seconds: 10},
    {layer: 'sheen', effect: 'transform:translateX(3px)', seconds: 14}
  ],
  draw({a, b, d, h, ivory, m, n, r, u, w}) {
    return C(r, 403, 99, 43) +
      C(n, 363, 44, 1) +
      star(b, 526, 54, 4) +
      C(n, 549, 47, 1) +
      P(a, 'M0 195l273-29 91-50 47 29 60-31 77-11 52-32v149H0Z') +
      P(m, 'M0 208l312-31 60-26 35 14 67-26 126-13v94H0Z') +
      P(d, 'M0 220l304-24 123-42 173-35v101Z') +
      P(m, 'M209 220l188-53h142l61 38v15Z') +
      P(w, 'M232 220l183-53h61l-50 7 29 5-41 4 24 6-58 7 34 14-99-6 7 8Z') +
      P(h, 'M388 164v-19l21-12h111l-10 33Z') +
      P(d, 'M404 146a59 59 0 0 1 118 0Z') +
      P(m, 'M407 142a56 56 0 0 1 112 0Z') +
      P(u, 'M408 142a55 55 0 0 1 55-51L444 142Z') +
      P(w, 'M414 130q11-36 49-39-19 9-27 36Z') +
      L(w, 1.4, 'M464 89v55m0-55q-28 9-28 54m28-54q28 9 28 54m-81-23q55-12 102 0m-106 12q58-11 111 0') +
      P(d, 'M399 142h126v16H399Z') +
      G('windows',
        R(ivory, 407, 147, 5, 4) +
        R(ivory, 415, 147, 5, 4) +
        R(ivory, 423, 147, 5, 4) +
        R(ivory, 431, 147, 5, 4) +
        R(ivory, 439, 147, 5, 4) +
        R(ivory, 447, 147, 5, 4) +
        R(ivory, 455, 147, 5, 4) +
        R(ivory, 463, 147, 5, 4) +
        R(ivory, 471, 147, 5, 4) +
        R(ivory, 479, 147, 5, 4) +
        R(ivory, 487, 147, 5, 4) +
        R(ivory, 495, 147, 5, 4)
      ) +
      P(h, 'M474 220l34-86 92-56v142Z') +
      P(r, 'M501 151l99-54v14l-102 51Z') +
      P(d, 'M485 220l23-54 92-43v97Z') +
      L(w, 1.2, 'M508 134l92-56m-83 72-20 51m49-69-30 70m59-86-44 97') +
      G('sheen',
        fleck(b, 434, 187, 38) +
        fleck(u, 373, 200, 47) +
        fleck(b, 423, 174, 19) +
        fleck(w, 459, 204, 18)
      ) +
      pine(d, 371, 174, 28) +
      pine(d, 357, 179, 20)
  }
}

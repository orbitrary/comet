'use strict'

const {C, G, L, P, pine, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Library at the rim',
  title_de: 'Bibliothek am Kraterrand',
  alt: 'Steps lead from the ridge to a library whose illuminated shelves overlook the valley.',
  alt_de: 'Stufen führen vom Grat zu einer Bibliothek, deren beleuchtete Regale zum Tal hin sichtbar sind.',
  ink: 'iris',
  tracks: [{layer: 'detail1', effect: 'opacity:.61', seconds: 10}],
  draw({a, amber, b, coral, d, dark, h, m, r, u, w}) {
    return C(r, 449, 92, 69) +
      P(a, 'M0 192q164 1 322-26l100-38 80-27 98-18v137Z') +
      P(m, 'M0 213l276-17 111-28 55-29 71-22 87-20v123Z') +
      P(d, 'M259 220l127-40 65-32 84-19 65-20v111Z') +
      pine(d, 373, 183, 32) +
      pine(d, 392, 182, 55) +
      pine(d, 401, 180, 33) +
      P(h, 'M351 220l86-46 93-30 70-18v22l-59 13-84 36-51 23Z') +
      P(u, 'M365 218l105-38 130-32v12l-133 41-42 19Z') +
      transform('translate(416 115)',
        P(dark ? '#040D1B' : '#11233D', 'M0 62V0l61-36 104 9v80l-103 18Z') +
        P(dark ? '#55496D' : '#948CC3', 'M63-33l98 9v75L63 70Z') +
        P(r, 'M-9 1l65-49 111 11 9 14-113-8-69 41Z') +
        P(coral, 'M-9 1l65-49 110 11-104-3Z') +
        P(amber, 'M11 55V16l39-21v63Z') +
        P(b, 'M22 61V29l19-9v43Z') +
        L(dark ? '#040D1B' : '#11233D', 4, 'M75-13h75v51l-75 13Z') +
        P(dark ? '#040D1B' : '#11233D', 'M75-13h75v51l-75 13Z') +
        L(amber, 4, 'M80-7v10m9-10V3m8-11 2 11m6-11V2m9-9V2m7-8v7m9-9V1m10-8-3 8M81 13v10m8-10v8m9-8v8m8-9v7m10-7v7m10-7v7m11-8v7m8-9v8M83 31v10m8-11 2 9m11-11v8m8-9v8m11-10v8m10-9v8m9-10v8') +
        L('#FFFCF5', 1.4, 'M77 9l69-5m-69 25 69-9') +
        L(w, 1, 'M83 7V45m18-38v34m24-33v27') +
        L(h, 2, 'M78 57l77-14m-77 19 77-14') +
        L(amber, 1.2, 'M47 7v44m-32-30v29') +
        P(h, 'M110-40v-13h8v13Z') +
        P(d, 'M108-54h12v3h-12Z')
      ) +
      P(dark ? '#9080A1' : '#CBC0D9', 'M427 174l36 3-36 43h-98Z') +
      L(dark ? '#25213E' : '#534069', 3, 'M347 212h85m-67-9h75m-55-9h63m-44-9h51') +
      G('detail1',
        P(amber, 'M431 126q0 5 5 5q-5 0 -5 5q0 -5 -5 -5q5 0 5 -5Z')
      ) +
      P(h, 'M494 220l71-41 35-2v43Z') +
      L(u, 1.3, 'M356 197l68-33v15m-51 9v14m29-27v14') +
      pine(d, 564, 209, 44) +
      pine(d, 583, 206, 88) +
      pine(d, 600, 211, 69) +
      P(b, 'M353 41q0 4 4 4q-4 0 -4 4q0 -4 -4 -4q4 0 4 -4Z')
  }
}

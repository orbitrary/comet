'use strict'

const {E, G, L, P} = require('../../brush.cjs')

module.exports = {
  title: 'Last post for the outpost',
  title_de: 'Letzte Post zum Außenposten',
  alt: 'A tied mailbag waits beside the open doorway of a roadside post.',
  alt_de: 'Ein zugeschnürter Postsack steht neben der offenen Tür einer Poststation am Wegesrand.',
  ink: 'clay',
  tracks: [
    {layer: 'window', effect: 'opacity:.61', seconds: 10},
    {layer: 'motion', effect: 'opacity:.61', seconds: 10}
  ],
  draw({a, amber, b, coral, d, dark, frost, h, m, n, oxide, r, w}) {
    return E(r, 460, 72, 50, 50) +
      P(n, 'M337 95.4q0 3.6 3.6 3.6q-3.6 0 -3.6 3.6q0 -3.6 -3.6 -3.6q3.6 0 3.6 -3.6Z') +
      E(n, 378, 54, 1.2, 1.2) +
      P(a, 'M0 194L285 174 392 111 466 149 600 92V220H0Z') +
      P(m, 'M14 220L318 183 425 128 524 158 600 127V220Z') +
      P(d, 'M252 220L374 179 466 166 600 156V220Z') +
      P(w, 'M294 220L396 189 505 178 475 188 384 220ZM488 182L600 173V180L529 190 489 188Z') +
      P(m, 'M493 172L468 220H419L485 171Z') +
      P(h, 'M458 162V109L501 80 549 117V174Z') +
      P(d, 'M549 174V117L579 108V163Z') +
      P(r, 'M442 119L501 71 540 76 593 111 541 120 501 85 454 119Z') +
      P(oxide, 'M501 71L540 76 593 111 541 120Z') +
      P(coral, 'M501 71L540 76 550 82 508 77Z') +
      L(dark ? '#E8BBA4' : '#312438', 2, 'M536 76V51M528 60H547M530 69L544 54') +
      P(w, 'M473 168V115H505V170Z') +
      P(d, 'M476 166V118H502V170Z') +
      P(m, 'M502 170L516 177V124L502 118Z') +
      P(b, 'M520 133L538 135V151L520 149ZM555 131L571 128V143L555 147Z') +
      L(w, 1.2, 'M529 134V150M520 141L538 143M563 129V145M555 139L571 135') +
      P(d, 'M458 161L550 172 534 178 445 167Z') +
      P(w, 'M458 161L546 172 542 174 451 164ZM466 167L511 173 506 176 461 170ZM458 173L504 179 498 182 453 176Z') +
      G('window',
        E(amber, 500, 104, 4, 4) +
        P(amber, 'M476 118L480 121V165L476 166Z')
      ) +
      G('motion',
        P(frost, 'M534 135q0 4 4 4q-4 0 -4 4q0 -4 -4 -4q4 0 4 -4Z')
      ) +
      P(d, 'M391 205L328 220H419L451 202Z') +
      `<path fill="none" stroke="${n}" stroke-width="3" stroke-linecap="round" d="M393 176C360 191 361 218 404 203M415 128Q376 132 380 175"/>` +
      P(r, 'M392 210C371 207 369 194 383 175Q399 148 396 138L375 118 393 119 400 111 409 119 423 112 432 120 420 139C450 154 460 185 449 204Q418 212 392 210Z') +
      P(oxide, 'M381 116L401 131 396 120 412 124 430 117 417 135 399 135ZM397 139Q401 156 386 187L396 183Q386 201 408 206L448 201Q428 216 389 209Q369 203 379 182Z') +
      P(coral, 'M411 140Q437 152 445 179L423 156 426 164ZM402 112L414 119 427 115 412 124Z') +
      L(d, 3.4, 'M396 133L422 136M397 137L419 140') +
      L(d, 1.9, 'M402 137Q375 148 381 136Q385 126 402 137Q373 159 386 158Q396 159 402 137L420 151M401 138Q386 157 395 173') +
      P(frost, 'M401 166L437 160 440 183 405 188Z') +
      `<path fill="none" stroke="${r}" stroke-width="2.1" d="M401 166L422 177 437 160M404 188L416 174M440 183L427 172"/>`
  }
}

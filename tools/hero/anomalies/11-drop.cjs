'use strict'
const {G, T, P, L, C, E, star, ring, pine} = require('./marks.cjs')

module.exports = {
  title: "Time in a drop",
  title_de: "Tropfenzeit",
  alt: "A suspended drop holds an upside-down reflection of the shore and its red sun. Ripples spread across the lake below.",
  alt_de: "In einem schwebenden Wassertropfen steht die Landschaft kopf. Unter der roten Sonne breiten sich Ringe auf dem See aus.",
  ink: 'fjord',
  motion: {"rings":"expand","drop":"rise","glints":"wink"},
  draw
}

function lens(c) {
 const contour='M0-78C-6-48-54-22-54 16A54 54 0 0 0 54 16C54-23 6-48 0-78Z'
 const glass=P(c.d,contour)+P(c.b,'M0-69C-10-39-51-13-51 16A51 51 0 0 0 51 16C51-14 8-43 0-69Z')+
 P(c.f,'M0-60C-9-33-46-17-46 17A46 46 0 0 0 46 17C46-12 9-33 0-60Z')+
 P(c.i,'M-40 20A41 41 0 0 0 41 17Q12 4-40 20Z')
 const world=C(c.r,1,25,24)+P(c.o,'M-20 36Q8 52 24 31A24 24 0 0 1-20 36Z')+
 P(c.m,'M-40 10L-12-4L21 5L43 14L27 27L17 17L-8 22L-19 18L-29 30Z')+
 P(c.d,'M-44 10L-24 0L-3 5L16-3L44 9L46 16L26 11L-6 14L-26 20L-45 15Z')+
 P(c.u,'M-22-20L-7-27L11-20L19-21L40-1L44 9L16-3L-4 6L-24 0L-44 10L-35-9Z')+
 P(c.b,'M4-24C27-17-25-16-2-11Q20-8 3 6L-4 10Q15-6-10-8C-35-13 18-21 4-24Z')+
 T(0,0,pine(c.d,28,-15,21)+pine(c.d,19,-13,15)+pine(c.d,-29,-10,15)+pine(c.d,-23,-10,23),180)
 const gloss=L(c.i,2.4,'M-38 37Q-51 15-32-12M-29-17L-21-26M4 62Q27 59 38 41')+
   L(c.f,1.4,'M46 35Q58 10 34-20')+star(c.i,30,-9,6.6)
 return glass+world+gloss
}

function draw(c,mark){
 const lake=mark(`b*326 47 5|n370 82 1.4|n*552 32 4.3|b576 67 1.4
 aM0 198L203 173L291 154L344 111L389 141L489 159L534 117L557 124L600 81V220H0Z
 mM0 205L253 168L296 143L328 138L345 111L331 144L295 158L410 156L499 161L550 126L559 134L600 99V220H0Z
 hM0 211L252 174L317 147L378 165L514 164L564 135L600 116V220H0Z
 dM0 220L324 157L364 166H519L557 150L600 126V220Z
 mM219 220L332 166H542L600 206V220Z
 aM263 220L374 166H501L559 198L476 195L507 210Z
 dM0 220L299 162L337 170L304 176L330 185L268 210L302 220Z
 dM496 220L556 204L540 200L575 187L526 169L600 142V220Z
 @pines d 308 169 44 322 169 36 291 170 24 536 162 25 562 164 62 584 159 84 552 168 39`)
 const still=E(c.h,443,185,69,9)+E(c.d,443,185,40,6)+E(c.r,443,185,17,3)
 const ripples=G('rings',ring(c.f,443,185,101,17,0,1.15)+ring(c.u,443,185,78,11,0,1.5)+ring(c.f,443,185,44,6,0,.94))
 const spark=G('glints',mark('w*413 186 3.8|w*505 198 3.4|w*354 182 2.5|b365 117 2|b375 109 1.5|b526 77 2.6|f*439 81 2.4'))
 return lake+still+ripples+spark+G('drop',T(443,93,lens(c)))
}

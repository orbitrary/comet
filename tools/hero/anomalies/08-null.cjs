'use strict'
const {P, L, C, G, T, star, ring, fade} = require('./marks.cjs')

module.exports = {
  title: "Null point",
  title_de: "Nullpunkt",
  alt: "A red sphere hovers between two crystal tips. Fragments of rock hang in midair.",
  alt_de: "Zwischen zwei aufeinander gerichteten Kristallspitzen schwebt eine rote Lichtkugel. Gesteinssplitter stehen mitten im Fall still.",
  ink: 'steel',
  motion: {"core":"pulse","gravel":"rise"},
  draw
}

function spire(c) {
 return P(c.d,'M-140-127H101L43-72L28-57L10-21L0-17L-8-28L-25-37L-45-72L-82-81Z')+
 P(c.h,'M-90-123H-28L-7-60L0-17L-25-37L-44-78Z')+
 P(c.b,'M-19-48L-28-111L-11-70L0-17Z')+
 P(c.m,'M12-125L41-91L16-57L0-17Z')+
 P(c.w,'M0-17L17-62L11-59L23-110L2-48Z')+
 P(c.u,'M26-59L45-112L63-112L42-79ZM-61-75L-44-72L-35-57Z')+
 P(c.v,'M-7-29L0-17L8-21L1-20Z')+
 L(c.f,1.3,'M-18-51L-10-47L-5-31M2-22L8-38')
}

function draw(c,mark){
 const field=mark(`n*311 67 4.5|b361 112 1.4|n*562 125 3.6|b585 65 1.4
 aM242 0H600V40L520 64L492 78L466 65L382 42L344 27Z
 mM312 0H600V23L538 40L528 56L453 48L390 42Z
 hM369 0H600L488 51L452 27Z
 aM0 216L238 196L370 139L451 164L512 159L575 143L600 115V220H0Z
 mM104 220L283 192L399 148L433 158L520 177L600 131V220Z
 hM234 220L389 173L420 155L520 181L600 155V220Z`)
 const balance=ring(c.u,450,110,79,16,0,1.7)+ring(c.b,450,110,49,9,0,1.1,4.6)
 const pair=T(450,110,spire(c)+T(0,0,spire(c),180))+
   mark('dM0 220L335 194L393 173L415 178L359 199L439 220ZM488 220L542 185L600 161V220Z')
 const dust=G('gravel',mark('@debris w u h 387 81 .58 -17|@debris u h d 369 132 .84 6|@debris u h d 492 77 .51 28|@debris u h d 535 128 .73 -3|@debris m h d 501 151 .29 18|@debris a h d 393 124 .32 5'))
 const core=G('core',fade(.17,C(c.r,450,110,21))+C(c.r,450,110,12)+star(c.i,450,110,7.6))
 return field+balance+pair+dust+core
}

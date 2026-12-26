'use strict'
const {G, T, P, L, C, R, rep, fmt} = require('./marks.cjs')

module.exports = {
  title: "The city above",
  title_de: "Gegenstadt",
  alt: "Two cities grow toward one another from opposite horizons. A ferry crosses the red sun between their towers.",
  alt_de: "Zwei Städte wachsen von gegenüberliegenden Horizonten aufeinander zu. Zwischen ihren Türmen zieht eine Fähre an der roten Sonne vorbei.",
  ink: 'lagoon',
  motion: {"ferry":"glide","windows":"wink"},
  draw
}

function skyline(c,high) {
 const towers=high?
  [[-97,17,14],[-78,28,21],[-64,39,12],[-45,61,21],[-21,34,17],[-7,25,11],[11,44,20],[30,22,12],[48,32,14],[73,22,17],[95,30,14]]:
  [[-107,24,16],[-87,19,14],[-71,41,20],[-47,25,21],[-26,37,17],[-5,52,15],[11,33,13],[26,47,19],[52,71,21],[70,38,12],[91,56,22],[109,38,13]]
 const lit=high?c.f:c.F
 const surface=high?c.m:c.h
 const blocks=towers.map(([x,h,w],i)=>{
   const y=fmt(12*(1-(x/120)**2))
   const roof=i%3?P(c.d,'M0 5L'+w+' -2V'+h+'H0Z'):R(c.d,0,0,w,h,2)
   const facade=R(surface,1,6,fmt(.4*w),h-7)
   const edge=R(lit,1,6,1.3,fmt(.58*h))
   const glow=rep(Math.min(6,Math.floor((h-6)/6)),j=>j%3===1?'':R(i%2?lit:c.u,fmt(w*.62),6+j*5.5,fmt(w*.26),1.6))
   const mast=h>=50&&w<20?L(c.d,1.8,'M'+(w-5)+' 2v-13')+C(high?c.b:c.r,w-5,-12,1.9):''
   return T(x-w/2,y-h,roof+facade+edge+glow+mast)
 }).join('')
 const spire=high?
  P(c.d,'M-61-4L-52-43L-43-64L-39-5Z')+P(c.m,'M-52-43L-43-64L-45-32Z')+L(c.b,1.3,'M-58-10L-52-39L-46-53')+L(c.d,1.8,'M-43-54V-74')+C(c.b,-43,-74,1.8):
  P(c.d,'M42-9L53-75L68-19L70-5Z')+P(c.m,'M53-75L61-36L53-49Z')+L(c.d,1.8,'M53-66V-83')+C(c.r,53,-83,1.8)
 const rim=P(c.d,'M-128 3Q-9 19 126 2L97 26H-99Z')+
  P(c.u,'M-127 3Q0 23 125 2Q0 17-127 3Z')
 return blocks+spire+rim
}

function draw(c,mark){
 const sky=mark(`b*270 86 4.8|n353 95 1.4|n*546 61 4|b583 87 1.4
 r438 110 61|oM383 136Q444 171 497 125A61 61 0 0 1 383 136Z
 aM108 0Q385 63 600 0Z|mM186 0Q409 54 600 0Z
 aM0 209Q195 194 299 157L364 152L449 164L530 110L561 122L600 102V220H0Z
 mM45 219Q296 183 352 157L455 186L553 137L600 111V220Z
 @thin v 423 82 48 0|@thin i 494 115 56 1`)
 const high=T(430,32,skyline(c,true),180)
 const low=T(456,168,skyline(c,false))
 const banks=mark(`dM184 0H600L550 15Q446 47 275 20Z
 hM291 0Q413 33 600 0Z
 hM0 215Q200 207 331 159Q440 186 600 147V220H0Z
 dM47 220Q248 208 337 167Q479 207 600 141V220Z
 mM277 220Q485 211 600 160Q542 202 459 220Z
 hM345 220Q495 208 600 171L600 203L517 220Z
 dM417 220Q563 198 600 176V220Z`)
 const windows=G('windows',mark('s1.2/2 4M370 178Q475 201 559 169|f1.2/2 4M328 20Q440 35 507 23'))
 const ship=G('ferry',T(424,104,mark('iM-42 2L-5 0L-3 3Z|dM-15-7L-6-3L3-4L10-1L14 0L6 3H-10Z|bM-4-3L3-4L10-1H-2Z|f1M1-2H5|iM-7 0H11L-3 1Z'),-8))
 return sky+high+low+banks+windows+ship
}

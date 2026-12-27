'use strict'
const {G, T, L, P, star} = require('./marks.cjs')

module.exports = {
  title: "Ring jump",
  title_de: "Ringsprung",
  alt: "A glowing comet passes through three staggered rings, leaving a bright trail over a dark plain.",
  alt_de: "Ein glühender Komet durchquert drei versetzte Ringe. Sein Schweif zieht eine helle Spur über die dunkle Ebene.",
  ink: 'iris',
  motion: {"spark":"pulse","rays":"track"},
  draw
}

function gate(c,x,y,k,front) {
 const d=front?'M0-85A51 85 0 0 0 0 85':'M0-85A51 85 0 0 1 0 85'
 const wall=T(-5,0,L(c.dark?c.u:c.h,12,d))+L(c.d,10,d)+L(c.b,3.8,d)+L(c.f,1.25,d)
 const marks=front?L(c.w,3.5,'M-21-76A51 85 0 0 0-51 8','.4 7')+
  P(c.d,'M-52-28L-43-27L-43-16L-55-18ZM-47 20L-37 47L-45 51L-54 21Z')+
  L(c.r,3.9,'M-49-25L-50-19M-47 26L-43 38'):''
 return T(x,y,wall+marks,22,k)
}

function draw(c,mark){
 const plain=mark(`n*311 96 4|b421 42 1.4|n*541 145 3.8|b582 112 1.5
 aM0 197L283 146L336 132L382 143L493 107L600 59V220H0Z
 mM0 203L292 160L369 157L481 114L536 122L600 94V220H0Z
 hM0 208L294 170L418 173L535 125L600 107V220H0Z
 dM0 218L304 180L399 188L573 130L600 133V220Z
 mM345 220L491 167L463 181L600 146L600 155L520 173L531 174L423 220Z
 hM486 220L600 180V192Z
 @thin m 435 187 68 -14|@thin m 297 201 104 -6`)
 const gates=[[320,154,.315],[390,130,.56],[488,96,.9]]
 const half=front=>gates.map(([x,y,k])=>gate(c,x,y,k,front)).join('')
 const tail=mark(`oM192 202L551 52L560 63Z
 rM192 202L556 44L564 59Z
 iM220 190L557 49L559 55Z
 r567 52 18|v568 52 13|i570 50 9`)
 const glint=G('spark',star(c.i,569,52,24)+star(c.r,570,51,5))
 return plain+half(false)+tail+G('rays',mark('@dust r 322 145 432 96 543 50 4 24 .8'))+half(true)+glint
}

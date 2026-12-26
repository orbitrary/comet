'use strict'
const {G, P, L, ribbon, polyline} = require('./marks.cjs')

module.exports = {
  title: "Fold in space",
  title_de: "Raumfalte",
  alt: "A landscape bends like folded paper in front of a red sun. A blue river follows the crease into the valley.",
  alt_de: "Vor einer roten Sonne knickt die Landschaft wie gefaltetes Papier ab. Ein blauer Fluss folgt der scharfen Kante bis ins Tal.",
  ink: 'fjord',
  motion: {"river":"pulse","glints":"wink"},
  draw
}

function valley(c) {
 // The terrain to the right of the crease rolls toward the viewer.
 const fold=h=>t=>[
   383+217*t+100*h*(1-t),
   49+(.61*Math.sin(t*Math.PI)-.08*t)*160+(166-51*t)*h
 ]
 const inks=[c.a,c.m,c.h,c.d,c.u,c.h,c.d,c.m]
 const layers=inks.map((ink,i)=>ribbon(ink,fold(i/8),fold((i+1.01)/8),48)).join('')
 const seam=L(c.f,1.3,polyline(fold(.125),50))
 return P(c.d,polyline(fold(0),48)+'V220H420Z')+layers+seam
}

function draw(c,mark){
 const sky=mark(`n*288 52 4.8|b352 23 1.65|n*552 48 4.4|b568 24 1.4
 r469 96 66
 aM0 212Q261 177 362 61L383 49L364 220H0Z
 mM0 216C172 193 289 158 383 49L410 220H0Z
 hM49 220Q248 199 383 49L421 220Z
 dM130 220Q285 192 383 49L431 220Z`)
 const crease=mark(`dM383 49L483 215L486 220H288Z
 hM383 49L416 182L458 220H388Z
 mM383 49L422 116L467 207L417 153Z
 aM383 49L424 136L416 118L387 84Z
 wM383 49L387 84L407 148L393 119L388 126Z
 mM123 220L295 152L383 49L348 129L355 122L324 168L279 196Z
 uM282 169L333 119L383 49L329 133Z
 aM248 220L375 96L347 172L322 220Z
 hM211 220L345 134L272 201L296 193L268 220Z`)
 const river=G('river',mark(`bM383 49L383 95L367 129L369 144L343 186L335 220H265L324 184L347 140L357 138Z
 fM383 49L378 93L363 130L365 141L331 186L311 220H286L326 181L351 139L358 135Z
 iM383 49L378 85L367 113L370 112L363 128L359 129Z`))
 const dust=G('glints',mark('@dust f 318 215 344 168 370 135 6 22 .8|w*339 177 4|w*366 123 3|i*498 148 3.8|@dust w 444 126 504 193 552 120 3 19 .8'))
 return sky+valley(c)+crease+river+dust+mark('dM0 220L250 197L288 196L252 220ZM349 220L370 200L393 122L397 190L430 220Z')
}

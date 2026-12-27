'use strict'
const {G, T, P, C, ring, arc, pine} = require('./marks.cjs')

module.exports = {
  title: "Inner world",
  title_de: "Innenwelt",
  alt: "Mountains and forests curve around a red sun inside a hollow world. A river empties into a small lake.",
  alt_de: "Im Inneren einer hohlen Welt krümmen sich Berge und Wälder um eine rote Sonne. Ein Fluss mündet in einen kleinen See.",
  ink: 'lagoon',
  motion: {"ripples":"wash","glow":"pulse"},
  draw
}

function forest(c){
 const angles=[[-82,10],[-72,15],[-61,24],[-55,14],[-38,19],[-31,27],[-23,13],[-5,12],[13,13],[22,22],[29,14],[45,24],[51,15],[60,10],[70,22],[79,16]]
 return angles.map(([angle,height])=>T(0,0,T(0,-76,pine(c.d,0,0,height),180),angle)).join('')
}

function hollow(c,mark){
 const shell=C(c.d,0,0,94)+C(c.m,0,0,89)+C(c.a,0,0,84)+C(c.f,0,0,75)+
  arc(c,c.b,0,0,91,178,327,3.8)+arc(c,c.i,0,0,89,217,270,1.2)
 const sky=G('glow',C(c.r,2,-9,29))+
  P(c.d,'M-79 0A79 79 0 0 1 79 0L69-30L52-48L47-57L21-68L6-64L-18-71L-30-63L-43-61L-61-39L-71-17Z')
 const land=mark(`mM-74-7L-46-27L-19 1L11 12L37-15L51-8L74-14L71 18L42 52L-40 55L-71 22Z
 hM-76-11L-57-2L-46-27L-43-13L-23 4L-11 0L14 12L38-18L44-7L56-1L74-24L77 2L58 42L20 64H-30L-65 33Z
 iM-52-12L-46-27L-34-7L-44-13L-45-8L-48-15Z
 wM26-3L38-18L46-5L38-10L35-6L35-11Z
 dM-76-9L-56 4L-23 14L-14 11L4 18L44 5L58 10L76-9A76.54 76.54 0 0 1-76-9Z
 mM-3 15L19 13L4 19L29 24L13 28L42 36L64 32Q61 49 37 60L-3 70L-41 56L-63 35L24 35L5 29L15 25L-5 20Z
 fM-3 15L19 13L2 19L24 24L5 29L14 35H-3L-9 30L15 24L-7 19Z
 jM-52 39Q-12 33 53 39Q5 82-52 39Z
 uM-38 44L-2 39L31 43L3 47L16 50L-9 55Z
 rM-16 43H18L-6 47L10 48L-10 50L-3 46Z
 hM-69 27L-30 43L-43 43L-12 64L-49 57Z
 @pines h -44 36 18 -36 38 13 -49 33 14 41 36 18 46 36 13 51 31 16`)
 const water=G('ripples',mark('@thin i 5 44 31 0|@thin w -6 49 26 -1|@thin f 13 53 22 -2'))
 return shell+sky+forest(c)+land+water+ring(c.u,0,0,81,81,0,.92)
}

function draw(c,mark){
 const horizon=mark(`n*288 107 4.7|b339 52 1.5|n*533 27 4.6|b586 82 1.4
 aM0 204Q400 196 600 85V220H0Z
 mM0 215Q371 203 600 106V220H0Z
 hM0 220Q433 202 600 125V220Z
 dM201 220Q465 203 600 151V220Z
 @pit h d m 353 199 1.08 -11|@pit m h u 550 171 .74 -16|@pit h d m 578 197 1.63 -21`)
 const moon=C(c.d,327,139,14)+P(c.b,'M325 125A14 14 0 0 1 329 153Q347 140 325 125Z')
 return horizon+moon+T(448,106,hollow(c,mark))
}

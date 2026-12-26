'use strict'
const {G, P, L, T, C, star, fade} = require('./marks.cjs')

module.exports = {
  title: "Star roots",
  title_de: "Sternenwurzeln",
  alt: "A tree stands against a red sun. Below the ground its luminous roots cradle small planets.",
  alt_de: "Ein Baum steht im Gegenlicht einer roten Sonne. Unter der Erde umschließen seine leuchtenden Wurzeln kleine Planeten.",
  ink: 'lagoon',
  motion: {"nodes":"wink","core":"pulse","leaves":"drift"},
  draw
}

function tree(c,mark){
 const wood=mark(`dM-42 9C-19 4-2-2-6-21Q-9-33-30-52L-10-42Q-4-38 0-30Q13-55 12-73L16-69Q15-45 8-29C1-6 10-1 35 6L17 5L42 15L12 9L0 6L-19 8L-26 7Z
 dM-6-20Q-15-34-49-36L-78-35L-51-40L-68-49L-54-45L-58-54L-49-44Q-18-39-5-29Z
 dM-11-36Q-33-52-43-64L-22-52L-30-75L-21-66L-12-72L-19-61L-8-44Z
 dM-11-36Q-19-58-3-69Q-12-54-6-40Z
 dM9-54L2-66L-10-75L8-67L12-59L17-86L21-84L19-77L35-85L18-70L15-48Z
 dM2-27Q16-42 29-45L37-59L36-46L49-51L64-68L56-53L75-57L49-45L37-40L42-36L32-39Q16-35 6-20Z
 dM14-53Q22-65 33-71L22-60L14-48Z
 hM-19 4Q1-2-3-21L-7-36L2-24L-1-23L2-7L10 3L1 0L-5 4Z`)
 const leaf=(x,y,k,a,light=false)=>T(x,y,P(c.d,'M0 0Q-25-12 0-47Q23-15 0 0Z')+
  P(light?c.g:c.dark?c.t:c.h,'M0 0Q-25-12 0-47Q-5-28 0 0Z')+
  L(c.u,.9,'M0-3L-2-23L-6-28M-2-14L5-23'),a,k)
 const foliage=[[-66,-48,.68,-70],[-57,-52,.49,-27],[-74,-36,.47,-104],[-41,-62,.76,-49,1],[-28,-73,.53,-4],[-15,-70,.41,18],[-5,-67,.36,18],[-24,-39,.42,-14,1],[8,-66,.47,-17],[17,-85,.5,-16],[33,-83,.46,22],[31,-69,.56,56,1],[36,-58,.4,21],[63,-67,.58,57],[56,-51,.69,77],[36,-41,.65,115,1],[-48,-41,.72,-105,1]]
 return wood+foliage.map(args=>leaf(...args)).join('')
}

function planets(c){
 const orb=(x,y,k,color,shine,a)=>T(x,y,
   fade(.16,C(color,0,0,18))+C(color,0,0,13)+
   P(c.d,'M-11 7A13 13 0 0 0 8-10Q15 6-11 7Z')+
   L(shine,1.3,'M-9-5Q-5-12 4-10')+P(shine,'M-12 1Q0-3 13-1Q1-1-12 3Z'),a,k)
 const core=orb(3,55,1.07,c.r,c.F,-22)+
   L(c.F,1.5,'M-19 64C-14 74 31 51 24 46M-19 64Q-19 62-10 56M24 46Q21 44 14 48')
 return G('core',core)+orb(81,37,.68,c.b,c.f,12)+orb(-83,51,.55,c.g,c.f,8)
}

function roots(c,mark){
 const earth=mark(`hM-25 7L-3 1L12 6L26 12L19 10L47 20L20 16L35 29L15 21L1 8L-24 34L-18 25L-52 23L-19 19L-5 10Z`)
 const veins=[
   'M0 1C-1 18-21 25-46 22S-90 33-93 44Q-98 59-76 64L-42 75',
   'M-88 36L-115 30L-132 41L-152 41M-115 30L-136 21M-49 22L-77 14L-108 18',
   'M-4 4C-18 25-13 33-38 44C-59 57-40 73-64 78M-36 43L-67 41L-76 32',
   'M-1 1Q4 19-9 31C-36 53-18 77 3 81L21 99',
   'M3 9Q38 40 22 63L11 75L9 87M22 64L56 61L72 71M46 63L55 74',
   'M0 1Q5 16 31 16C49 17 51 24 68 27Q97 16 96 39Q95 54 84 54L59 48L42 52',
   'M29 16L55 10L78 15L99 8L116 11L146 1M99 8L114 20L136 19M96 35L119 43L129 55L146 50'
 ]
 const traces=veins.map((d,i)=>fade(.21,L(c.j,i%2?3.5:6,d))+L(i%2?c.u:c.f,i%2?1.18:1.75,d)).join('')
 const stars=[[-115,30],[-50,22],[-41,48],[-15,33],[27,42],[54,62],[30,16],[98,8],[119,43],[-91,63]]
 return earth+traces+planets(c)+G('nodes',stars.map(([x,y],i)=>fade(.21,C(c.f,x,y,i%2?4:6))+star(c.i,x,y,i%2?3.5:5.25)).join(''))
}

function draw(c,mark){
 const sky=mark(`b*307 59 4.5|n371 27 1.4|n*552 37 4|b579 84 1.5
 r440 73 57
 aM0 193L191 154L285 111L327 87L387 114L418 108L484 117L573 73L600 81V220H0Z
 mM0 203L243 155L308 107L327 87L319 105L333 102L375 116L459 122L541 101L600 72V220Z
 hM0 210Q226 177 325 133Q439 103 600 100V220H0Z
 dM0 220C259 181 277 134 440 128Q563 125 600 111V220Z
 hM70 220L295 161L349 147L280 173L298 171L247 191L281 185L195 220Z
 hM504 220L547 194L540 188L572 185L600 165V220Z
 @dust u 284 205 442 185 589 151 23 37 .82`)
 const wind=G('leaves',mark('tM332 75L340 70L347 72L337 77Z|gM542 67Q542 58 555 57Q549 66 542 67Z|tM326 60L331 58L328 63Z'))
 return sky+T(440,128,tree(c,mark)+roots(c,mark))+wind
}

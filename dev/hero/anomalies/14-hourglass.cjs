'use strict'
const {G, T, P, L, C, E, star, fade, rep, fmt, ring} = require('./marks.cjs')

module.exports = {
  title: "Sands of time",
  title_de: "Sand der Zeit",
  alt: "Two clouds of stardust form an hourglass. The dust changes from red to blue at the narrow waist.",
  alt_de: "Zwei Wirbel aus Sternenstaub bilden eine Sanduhr. An der engsten Stelle wechselt der Staub von Rot zu Blau.",
  ink: 'iris',
  motion: {"flares":"wink","dust":"rise","waist":"pulse"},
  draw
}

function cloud(c,fire){
 const [far,middle,close,shine]=fire?[c.o,c.r,c.v,c.s]:[c.h,c.j,c.b,c.f]
 const fog=P(far,'M-86-77Q-17-48-3 0H3Q12-47 86-77Z')+
 P(middle,'M-83-76Q-13-53-1 0H2Q8-41 64-77Z')+
 P(close,'M-62-77Q-6-44 0 0Q-5-27 4-36Q17-57 43-77Z')+
 P(shine,'M-30-76Q-6-56-9-33Q16-51 9-76Z')
 const mouth=E(far,0,-77,86,13)+E(middle,0,-78,78,10.5)+E(shine,0,-77,63,7.4)+
   E(far,0,-76,47,5.6)+E(c.d,0,-76,36,4.2)+ring(shine,0,-77,85,13,0,1.1)
 const ribbons=P(far,'M-53-61Q-38-37 47-56C20-44-13-45-24-49Q-9-45-8-32Q-24-46-37-48Z')+
   L(shine,1.32,'M-41-52Q3-38 54-62M-14-26Q-11-18 13-34')+
   P(shine,'M-30-46Q-14-35 22-38L16-36Q-25-31-30-46Z')
 return fog+mouth+ribbons
}

function grains(c){
 return rep(46,i=>{
   const t=(i+1)/48
   const x=(6+88*t*t)*Math.sin(7.81*i)
   const y=-73*t-4*Math.sin(i*12.23)
   const r=.55+(i%4)*.24
   return i%13?C(i%4?c.i:c.F,fmt(x),fmt(y),fmt(r)):star(c.i,fmt(x),fmt(y),3.7)
 })
}

function draw(c,mark){
 const nebula=mark(`n*288 53 4.4|b338 37 1.5
 aM0 217Q251 205 330 103C411-10 457 82 600 0V220H0Z
 mM0 220Q233 215 344 119C464 9 455 138 600 13V220Z
 hM106 220Q247 205 349 119C429 49 518 135 600 29V220Z
 dM208 220C366 164 331 103 461 91Q556 105 600 50V220Z
 hM261 220C437 171 486 220 600 135V220Z
 dM344 220Q550 210 600 152V220Z`)
 const stars=G('flares',mark('w*326 154 4|w567 164 1.5|v*578 108 3.8|f354 117 1.2|w*523 190 3.5|y400 85 .95|@dust w 293 195 384 84 558 78 13 40 .87'))
 const fog=cloud(c,true)+T(0,0,cloud(c,false),180)
 const pinch=G('waist',fade(.13,E(c.i,0,0,49,6))+P(c.i,'M-72 0Q-6-1-2-5L0-21L3-6Q5-1 72 0Q4 2 3 6L0 19L-2 6Q-5 2-72 0Z'))
 const dust=G('dust',grains(c)+T(0,0,grains(c),180))
 return nebula+stars+T(448,109,fog+dust+pinch,15)
}

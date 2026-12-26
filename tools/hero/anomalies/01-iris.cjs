'use strict'
const {G, T, P, L, C, E, R, star, fade, fmt} = require('./marks.cjs')

module.exports = {
  title: "Greetings from an asteroid",
  title_de: "Gruß vom Asteroiden",
  alt: "Wearing a spacesuit, Comet winks through the glass helmet and waves from a little asteroid. The blue dot orbits a red planet.",
  alt_de: "Comet zwinkert durch den gläsernen Helm und winkt im Raumanzug von einem kleinen Asteroiden. Der blaue Punkt kreist um einen roten Planeten.",
  ink: 'steel',
  motion: {"island":"rise","salute":{"effect":{"0%,27%,80%,100%":"transform:rotate(0deg)","37%,57%":"transform:rotate(-17deg)","47%,67%":"transform:rotate(14deg)"},"seconds":6.8},"satellite":orbit(),"glint":"wink"},
  draw
}

const {pieces,group}=require('../../states/figur.cjs')
const waving=pieces('Winken')
const suit='#FFFEFA',lining='#B8CCDC',rim='#EDF7FC',shade='#6D84A2',seal='#15263C'
const edge=(color,path,w=1.6)=>P(color,path)+L(seal,w,path)
const plate=(color,x,y,w,h,r=1.6,stroke=1.7)=>R(seal,x-stroke,y-stroke,w+2*stroke,h+2*stroke,r+stroke)+R(color,x,y,w,h,r)

// Keep the mask, ear star, eyes and pads exactly as drawn in Comet’s waving pose.
function helmet(c){
 const head=group('scale(.113) translate(-1073 -302)',waving('kopf'))
 const shell=C(seal,0,0,33.5)+C(suit,0,0,31.8)+
  P(lining,'M-27 17A31.8 31.8 0 0 0 31 7L27-5Z')+
  E(seal,0,-.8,29.8,29.5)+E(c.dark?'#5187B2':'#82BBDA',0,-.8,28.6,28.3)+
  P('#BDDDEB','M-26-10Q-16-33 10-27Q-10-22-20 1Z')
 // The visible shoulders meet the lower edge of the glass.
 const shoulders=P(seal,'M-21 17Q-18 12-10 12L9 10Q18 11 22 17A28 28 0 0 1-21 17Z')+
   P(lining,'M-20 18Q-16 13-9 14L10 12Q18 13 21 17Q14 26 3 27Q-10 28-20 18Z')+
   P(suit,'M-17 20Q-14 16-9 16L8 16Q17 14 18 20Q11 26 2 27Q-9 28-17 20Z')+
   P(seal,'M-12 15Q-11 13-12 9H11L13 16L9 24Q7 27 5 27H-4Q-9 26-12 15Z')+
   edge(c.r,'M-16 13Q-3 17 14 9L15 16Q13 24 0 24Q-12 24-16 18Z',1.25)+
   P(c.v,'M-10 20Q-4 23 10 19Q2 26-10 20Z')+L(seal,1.3,'M-14 23L-12 20M13 21L15 23')
 const side=plate(lining,-34,-6,5,14,2,1.3)+R(c.r,-34,-3,3,7,1)+
  plate(lining,29,-5,5,13,2,1.3)+R(c.r,31,-2,3,6,1)
 const glass=fade(.46,P('#B9F4FF','M-28-3Q-25-24-9-27L-1-28Q-18-24-28-3Z M12 24Q22 21 27 9Q22 24 6 26Z'))+
   L(suit,2.1,'M-25-10Q-22-19-14-23M-10-25L-7-26M21 16Q24 13 25 10')+
   G('glint',star(suit,22,-14,3.8))
 return T(-2,-61,shell+shoulders+T(0,-1.7,head,-3)+side+glass,-5)
}

function legs(c){
 const boot=plate(rim,-7,-15,14,14,4)+R(lining,-6,-10,12,4,1)+
  edge(suit,'M-6-8C-13-8-14-4-13-1Q-7 1 7-1V-7Z')+
  L(seal,2.1,'M-12 0H7')+L(c.r,2.6,'M-6-9H6')
 return T(-10,0,boot,-4)+group('translate(10 0) scale(-1 1)',boot)
}

function salute(c){
 // Only the forearm swings. Its parent fixes the joint at the end of the sleeve.
 const pads=waving('pfote-rechts').replace(/<path[^>]+\/>/,'')
 const glove=group('scale(.108) translate(-595 -449)',pads)
 const arm=edge(suit,'M-6 0Q-7-5-6-13H6Q7-6 6 0Q0 10-6 0Z')+
  P(lining,'M-6-7Q-2-2 6-4L5 0Q-2 4-6-1Z')+glove+
  plate(c.r,-7,-5,14,4,1.4,1.3)+L(rim,.9,'M-5-4H2')
 const sleeve=edge(suit,'M10-34Q24-32 38-41Q43-46 48-39Q51-35 47-31Q30-18 12-19Z')+
  P(lining,'M14-24Q24-23 46-33L45-31Q23-19 14-20Z')+
  L(shade,1.6,'M25-29L27-25M29-31L31-27')
 return sleeve+T(44,-35,G('salute',arm),24)
}

function uniform(c){
 const pack=plate(shade,-22,-39,36,26,4)+plate(lining,-23,-35,7,16,2)
 const left=edge(rim,'M-12-34Q-28-30-28-15L-17-12Q-15-20-10-20Z')+
   L(c.r,3,'M-26-21L-19-19')+group('translate(-23 -12) scale(.096) translate(-199 -552)',waving('pfote-links'))
 const body=plate(lining,-16,-35,32,23,6)+R(suit,-13,-35,25,20,4)+
   R(seal,-16,-15,32,4,1.5)+R(shade,-3,-14,6,2,.7)+
   plate(seal,-9,-28,18,10,1.5,1.1)+R(c.b,-8,-27,9,7,1)+star(suit,-3.5,-23.5,3)+
   R(c.r,3,-26,5,3,1)+L(rim,1,'M3-21H7')
 const scarf=edge(c.r,'M-11-33C-27-28-34-45-53-36L-45-33L-51-27Q-43-32-31-28Q-21-24-11-33Z')+
   P(c.o,'M-43-32Q-35-35-22-29Q-31-27-43-32Z')
 const collar=edge(c.r,'M-20-38Q1-32 19-38L16-30Q-3-25-19-31Z')+
   L(c.v,1.5,'M-14-33Q-9-31-3-31')
 const tail=L(seal,10,'M11-10Q34-4 36-16Q37-22 44-21')+
  L('#808B9E',7.4,'M11-10Q34-4 36-16Q37-22 44-21')+
  L('#46536A',2.4,'M24-11L25-6M30-12L32-8M35-18L39-16')
 return tail+pack+scarf+left+legs(c)+salute(c)+body+collar+helmet(c)
}

function rock(c,mark){
 const base=mark(`mM342 155L363 133L405 122L436 118L480 119L501 126L539 127L565 145L558 165L525 181L506 202L461 209L416 197L386 185L368 168Z
 hM342 155L387 158L418 150L451 158L504 136L538 128L564 145L559 165L525 181L506 202L460 209L416 197L386 185L368 168Z
 dM391 166L430 171L464 150L487 151L527 137L565 145L558 165L525 181L506 202L461 209L416 197L386 185L405 187L429 183Z
 hM451 178L466 161L510 153L515 174L489 194L464 200L478 182L461 180L483 168Z
 mM475 163L513 151L528 156L516 156L482 172L496 164Z
 aM342 155L363 133L408 121L432 117L480 119L496 126L539 127L518 132L466 128L432 137L398 135Z
 wM345 153L363 133L418 119L404 127L420 125L406 130L380 133Z
 uM371 159L386 148L413 139L390 151L399 148L388 160L401 170Z
 aM407 156L420 144L437 141L428 146L443 144L423 156Z
 dM394 163L400 155L406 155L413 159L407 166Z
 hM405 187L423 193L461 208L506 202L482 201L466 204L445 197L452 201Z
 @pit h d m 450 163 1.24 -23|@pit m h a 399 140 .89 -14
 @pit h d m 502 175 .69 -35|@pit h d m 543 149 .75 9|@pit m h a 519 134 .41 -4
 @pit h d m 426 180 .57 6|@pit m h a 374 148 .4 -15`)
 const shadow=P(c.h,'M430 124Q450 119 479 123L508 128L475 129L485 132L455 128L428 127Z')+
   E(c.d,453,124,23,2.3)
 const tether=mark(`d2.5M434 105C407 111 400 131 385 124
 i1.15M434 105C407 111 400 131 385 124
 q:382 119 4 10 1|d:380 117 8 5 1|r:381 118 6 3 1|hM383 129L394 130L381 131Z`)
 return base+shadow+tether+T(454,123,'<g stroke-linecap="round" stroke-linejoin="round">'+uniform(c)+'</g>',-2,1.09)
}

// Sample the projected orbit. The local y axis always follows the tangent,
// so both of the faint trailing dots turn with the satellite.
function orbit(){
 const effect={}
 for(let i=0;i<48;i++){
   const a=i*Math.PI/24,x=66*Math.cos(a),y=26*Math.sin(a)
   const dx=-66*Math.sin(a),dy=26*Math.cos(a)
   const k=(1+.09*Math.sin(a))/Math.hypot(dx,dy)
   const rounded=n=>Math.round(n*10000)/10000
   const matrix=[dy*k,-dx*k,dx*k,dy*k,x-66,y].map(rounded)
   const time=i===0?'0%,100%':fmt(100*i/48)+'%'
   effect[time]='transform:matrix('+matrix.join(',')+');animation-timing-function:linear'
 }
 return {effect,seconds:16}
}

function system(c,mark){
 const base=C(c.r,0,0,48)+mark(`oM-48 0A48 48 0 0 0 38.4 28.8C5 49-37 33-48 0Z
 vM-30 6L-16 10L-21 10Z
 vM5 6L34 11L24 11L27 12L15 10L18 10Z`)
 const moon=T(66,0,G('satellite',fade(.2,C(c.b,-4.5,-11.7,.85))+
  fade(.46,C(c.b,-1.9,-8.5,1.26))+C(c.b,0,0,5.75)))
 // The far half of the orbit passes behind the northern hemisphere.
 const front=mark(`rM-48 0A48 48 0 0 1 48 0Z
 vM-38-28Q-18-51 8-46Q-5-45-18-36L1-34L-24-33Z
 sM-34-32Q-21-46-4-46Q-20-43-34-32Z
 oM-6-15Q18-14 40-6L15-9L21-7L-5-12L4-12Z
 vM-42-9L-17-5L-28-5Z`)
 return T(325,91,base+moon+front,-21)
}

function draw(c,mark){
 const sky=mark(`b*264 90 4.1|n341 36 1.35|n*552 60 3.8|b575 27 1.5
 aM0 217Q163 206 301 162C475 106 538 128 600 62V220H0Z
 mM87 220Q233 201 328 171C439 137 525 141 600 81V220Z
 hM123 220Q340 181 459 158Q545 142 600 102V220Z
 dM208 220Q319 203 444 172Q537 155 600 120V220Z
 hM264 220Q479 183 600 143V220Z
 mM333 220Q503 199 600 160V220Z
 aM494 220Q573 191 600 179V220Z
 @dust w 261 201 435 162 595 101 28 21 .88
 `)
 const rocks=mark(`
 @debris a m h 270 152 .72 15|@debris m h d 318 174 .4 -15|@debris u m h 303 159 .25 10|@debris a m h 564 104 .8 10
 @debris m h d 578 85 .37 -9|@debris m h d 340 187 .37 42
 w*283 188 3.2|w*576 157 3.5|f585 172 1.7|w*366 199 3.2|w567 191 1.3|@dust w 324 202 474 211 577 174 13 14 .7`)
 return sky+system(c,mark)+rocks+G('island',rock(c,mark))
}

'use strict'
const {G, C, L, T, star, ribbon, fmt} = require('./marks.cjs')

module.exports = {
  title: "Stellar helix",
  title_de: "Sternenhelix",
  alt: "A red and a blue dust stream twist above a crater rim. Stars flare at the crossings.",
  alt_de: "Ein roter und ein blauer Staubstrom winden sich über einen Kraterrand. An den Kreuzungen entzünden sich Sterne.",
  ink: 'cobalt',
  motion: {"knots":"pulse","grains":"track"},
  draw
}

function draw(c,mark){
 const ground=mark(`n*311 101 4|b388 61 1.4|n*501 24 4.5|b574 112 1.6
 aM0 204Q329 195 600 106V220H0Z
 mM0 214Q329 212 600 120V220Z
 hM0 217Q389 195 600 129V220Z
 dM0 220Q459 200 600 142V220Z
 @pit h d m 399 197 1.62 -11|@pit m h u 482 176 .78 -19|@pit h d q 577 168 2.4 -23
 @pit h d m 515 193 .8 -15|@pit h d u 347 214 .62 -11`)
 const mist=mark(`zM0 204Q371 190 600 51V175L0 219Z`)
 return mist+ground+T(269,161,stream(c),-12)
}

// Increasing spacing puts the larger coils in front of the receding strands.
function stream(c){
 const xs=[0,32,74,129,200,294]
 let lightPoints='',particles='',ribs='',cords=''
 for(let i=0;i<xs.length-1;i++){
   const span=xs[i+1]-xs[i]
   const at=(t,side,offset=0)=>{
    const phase=t*Math.PI,x=xs[i]+span*t
    const radius=9+x*.17
    return [x,side*radius*Math.sin(phase)+offset*radius*(.21+.79*Math.sin(phase))]
   }
   for(let j=1;j<=6;j++){
    const t=j/7
    const pt=(s)=>at(t,s).map(fmt).join(' ')
    ribs+=L(c.m,1.25,'M'+pt(-1)+'L'+pt(1),'.5 3')
   }
   for(const side of [-1,1]){
    const red=(i%2===0)===(side<0)
    const band=(tone,f,g)=>ribbon(tone,t=>at(t,side,f),t=>at(t,side,g),20)
    const body=band(red?c.o:c.h,-.156,.156)+band(red?c.r:c.b,-.16,.06)+band(red?c.v:c.f,-.164,-.102)
    cords+=body
    for(let j=0;j<span/5;j++){
     const t=(j+.2)/(span/5),offset=.21+.13*Math.cos(j*8.15)
     const [x,y]=at(t,side,offset*side)
     particles+=C(red?c.r:c.b,fmt(x),fmt(y),fmt(.46+.5*Math.sin(j*2.88)**2))
    }
   }
 }
 for(const x of xs)lightPoints+=C(c.d,x,0,3+x*.022)+star(c.i,x,0,3+x*.018)
 return ribs+cords+G('grains',particles)+G('knots',lightPoints)
}

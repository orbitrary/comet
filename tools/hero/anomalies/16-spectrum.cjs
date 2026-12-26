'use strict'
const {G, L, P, T, star, fade, ribbon, polyline} = require('./marks.cjs')

module.exports = {
  title: "Fan of light",
  title_de: "Lichtfächer",
  alt: "A beam of light splits inside a floating crystal needle. Its colors arc across the horizon.",
  alt_de: "In einer schwebenden Kristallnadel bricht sich ein Lichtstrahl. Seine Farben ziehen als breite Bögen über den Horizont.",
  ink: 'steel',
  motion: {"glint":"pulse","grains":"track","shaft":"soft"},
  draw
}

function spectrum(c){
 const tones=[c.r,c.v,c.F,c.f,c.j,c.b]
 const edge=h=>t=>[413+t*200,113+(-116+h*23)*Math.sin(t*1.53)-12*Math.sin(6*t)+t*t*(17+3*h)]
 const broad=tones.map((col,i)=>ribbon(col,edge(i+.02),edge(i+.84),49)).join('')
 const line=L(c.i,1.15,polyline(edge(2.94),42))
 return broad+line
}

function needle(c) {
 const base=P(c.d,'M0-94L28-40L24 42L0 73L-25 34L-27-50Z')+
 P(c.q,'M0-94L1 73L-25 34L-27-50Z')+
 P(c.m,'M0-94L28-40L12-27L0 73L-7-28Z')+
 P(c.b,'M0-94L-7-28L-27-50Z')+
 P(c.w,'M0-94L12-27L0-33L-7-28Z')+
 P(c.j,'M-27-50L-7-28L-21 17Z')+
 P(c.u,'M0 73L13 17L24 42Z')+
 P(c.f,'M13 17L25-19L24 42Z')+
 L(c.i,1.2,'M0 73L-7-28L-27-50M-7-28L12-27L27-40M0 73L12-27')
 return T(410,115,base,16)
}

function draw(c,mark){
 const ridge=mark(`b*317 56 4.3|n378 34 1.5|n*510 21 4
 aM0 204Q209 178 347 134L461 111L600 22V220H0Z
 mM0 213Q240 188 343 151L444 122L600 99V220H0Z
 hM0 220Q211 199 354 151L396 159L480 142L600 58V220H0Z
 dM92 220Q260 198 365 154L388 179L456 176L534 123L600 103V220Z
 mM224 220L435 180L393 197L488 181L600 140V220Z
 hM255 220L366 202L345 215L538 169L600 152V220Z
 dM317 220L600 176V220Z`)
 const stream=mark(`dM225 183C318 168 298 48 413 112L414 119C305 61 318 174 225 183Z
 bM222 184C324 156 300 48 413 112L410 117C303 59 322 169 222 184Z
 iM225 184C319 164 299 55 412 114L413 117C301 61 320 166 225 184Z
 i*317 114 4.5`)
 const flare=G('glint',T(413,113,fade(.18,star(c.i,0,0,22))+star(c.i,0,0,16),21))
 const dust=G('grains',mark('@dust f 419 112 467 115 533 80 7 28 .89|w*509 100 3.8|w*472 83 3.3|w534 64 1.4|r*552 14 3.9'))
 const facets=mark('uM345 158L366 125L363 149L350 167Z|bM345 158L366 125L351 155Z|aM451 148L465 125L466 146L454 161Z|jM451 148L465 125L456 150Z|@thin w 402 193 74 -14|@thin b 420 187 38 -14')
 return ridge+G('shaft',needle(c))+stream+spectrum(c)+flare+dust+facets
}

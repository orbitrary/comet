'use strict'
const {G, P, L, rep, fade, fmt} = require('./marks.cjs')

module.exports = {
  title: "Polar folds",
  title_de: "Polarfalten",
  alt: "Blue and green curtains of light hang in long folds above a fjord. Their luminous hem reflects between the dark shores.",
  alt_de: "Grünblaue Lichtschleier hängen in langen Falten über dem Fjord. Ihr heller Saum spiegelt sich zwischen den dunklen Ufern.",
  ink: 'fjord',
  motion: {"rays":"pulse","glints":"wink","gleam":"wash"},
  draw
}

const folds=[
  [[221,171,17],[305,146,74],[303,78,87],[391,91,97]],
  [[391,91,97],[430,97,112],[500,151,117],[503,114,132]],
  [[503,114,132],[505,89,112],[437,122,107],[461,93,129]],
  [[461,93,129],[495,52,84],[553,108,76],[625,26,103]]
]
const lift=([x,y,h],f)=>[fmt(x+f*h*.145),fmt(y-h*f)].join(' ')
function edge(p,f,reverse=false){
 const coords=(reverse?p.slice().reverse():p).map(pt=>lift(pt,f))
 return coords[0]+'C'+coords.slice(1).join(' ')
}
// A continuous halo softens the hem across the joins between folds.
function halo(){
 const curve='M'+folds.map((p,i)=>{
   const part=edge(p,.02)
   return i?part.slice(part.indexOf('C')):part
 }).join('')
 const line=(w,k)=>fade(k,L('#56FEC1',w,curve))
 return line(39,.04)+line(27,.07)+line(17,.11)+line(10,.16)+line(5,.25)
}
function sheet(c,p,i){
 const green=c.dark?'#50F0B0':'#53E4B8'
 const sky=c.dark?'#6681E8':'#4B8BDC'
 const main=i===2?c.b:i===3?green:'#38D7D3'
 const band=(a,b,color,amount)=>fade(amount,P(color,'M'+edge(p,a)+'L'+edge(p,b,true)+'Z'))
 const line=(y,width,color,amount)=>fade(amount,L(color,width,'M'+edge(p,y)))
 const shade=rep(14,k=>band(-.01,.055+k*.068,k<8?main:sky,.054))+
  band(.21,.72,c.b,.07)+band(.32,.55,'#947DF7',.08)
 const rim=band(.01,.225,main,.18)+band(.01,.11,green,.38)+band(0,.067,c.f,.7)+
   band(0,.028,'#E7FFF2',.95)+line(.014,1.3,c.e,.85)
 return shade+rim
}
function rays(c,p,i){
 const shafts=thin=>rep(i===2?13:35,j=>{
  const t=(j+.21+.15*Math.sin(j*23))/(i===2?13:35),u=1-t
  const [x,y,h]=[0,1,2].map(n=>p[0][n]*u**3+3*p[1][n]*u*u*t+3*p[2][n]*u*t*t+p[3][n]*t**3)
  const length=h*(.34+.31*(1+Math.sin(j*3.4+i*8))+.19*Math.cos(j*2.7))
  const shaft=(w,len)=>'M'+fmt(x-w)+' '+fmt(y-.7)+'L'+fmt(x+len*.145+Math.cos(j))+' '+fmt(y-len)+'L'+fmt(x+w)+' '+fmt(y-.8)+'Z'
  return thin?shaft(j%5?.4:.95,length*1.17):shaft(2.1+Math.cos(j),length)
 })
 return P(i===1?c.f:'#8DFFCE',shafts(false))+P(c.e,shafts(true))
}
function draw(c,mark){
 const sky=mark(`b*267 79 4.1|n304 44 1.4
 ?aM0 200C314 171 249 38 425 7L600-24V220H0Z
 ?mM112 205C343 163 275 45 463 22L600-22V220H0Z
 ?hM158 203C357 137 289 44 485 25L600-24V220H0Z
 ?dM190 201C359 145 305 51 501 27L600-18V220H0Z
 !kM0 220Q421 77 600 0V220Z
 w*443 44 2.8|w534 16 1.25|b554 33 1.4|f*540 112 4|i394 62 1.1|i561 81 .9
 @dust f 323 125 410 41 604 35 17 31 .74`)
 const curtain=halo()+folds.map((p,i)=>sheet(c,p,i)).join('')
 const fibres=G('rays',fade(.36,folds.map((p,i)=>rays(c,p,i)).join('')))
 const dusk=mark(`r427 150 22
 mM0 192L224 166L327 126L380 151L401 141L430 157L471 138L486 142L532 106L600 136V220H0Z
 mM514 138L561 97L593 87L600 70V149L530 175Z
 hM0 208L259 172L329 126L368 152L397 148L440 167L532 106L555 127L600 94V220H0Z
 uM274 162L329 126L354 143L333 137L337 144L323 138L300 155L306 147Z
 uM450 161L532 106L519 130L519 121L501 143L505 130Z
 dM0 215L326 147L353 159L413 166L477 163L550 133L600 111V220H0Z
 mM280 220L392 166H510L480 177L553 210L449 220Z
 aM307 220L412 166H483L452 177L487 181L456 188L516 211Z
 hM405 220L503 187L550 200L539 220Z
 uM335 220L430 173L414 181L449 173L422 194L475 181L433 205Z
 dM0 220L276 158L299 171L336 166L389 188L329 197L364 212L304 220Z
 dM455 220L540 199L493 190L600 144V220Z
 @pines d 302 179 52 319 177 38 339 172 26 285 165 26 549 175 73 579 174 101 529 185 53 599 172 99`)
 const reflection=fade(c.dark?.79:.68,P('#59F7C3','M373 220L435 196L417 197L465 180L448 181L475 168L462 177L477 176L450 186L473 184L433 198L467 196L437 201L447 202L412 220Z'))
 const gleam=G('gleam',mark('rM398 181L423 170L416 169L440 167L424 174L435 174Z|@thin w 437 185 69 -2|@thin i 425 173 45 0|@thin f 423 198 61 -3|@thin i 454 184 31 -2|@thin f 443 188 42 -2|@thin u 473 202 49 -6|@thin f 411 210 66 -4'))
 const stars=G('glints',mark('e*394 111 2.6|f*501 50 3.2|w514 97 1.3|w352 94 1.6|w*575 53 3.7'))
 return sky+curtain+fibres+stars+dusk+reflection+gleam
}

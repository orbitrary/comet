'use strict'

const {C,G,L,P,R,T,star,rep}=require('../../brush.cjs')

// Three stalls follow the curve of the crater. Only the nearest counter faces us.
function terraces({p,a,m,h,d,w,b,amber,coral,dark}) {
  const rim=dark?amber:coral
  return C(rim,388,54,30)+C(p,399,44,28)+
    star(b,334,62,5)+C(b,426,32,1.5)+C(dark?w:h,359,26,1.2)+
    P(a,'M0 201L247 177L303 124L331 101Q390 149 479 60L540 15L600 0V220H0Z')+
    P(m,'M0 213L257 179L331 101L317 129L335 125L353 138Q429 136 473 96L493 85L527 48L552 37L600 0V220H0Z')+
    P(h,'M0 220L295 161L373 148C475 131 505 76 542 64L600 22V220Z')+
    P(w,'M203 220Q211 175 347 166Q430 160 479 131Q453 160 372 176Q287 196 292 220Z')+
    P(a,'M230 220Q242 185 360 169Q265 189 269 220Z')+
    P(m,'M269 220Q325 173 465 163L480 220Z')+
    P(d,'M0 220L342 194L404 187L429 175L496 170L516 220Z')+
    P(h,'M339 116Q399 154 496 68Q404 163 339 116Z')+
    P(rim,'M366 119Q414 126 470 74Q429 121 366 119Z')+
    L(rim,2.2,'M309 121L331 101Q390 149 479 60L540 15')
}

function smallStand({r,w,a,h,d,amber,dark},x,y,k) {
  return T(x,y,
    P(dark?amber:w,'M1-30H55V-12H1Z')+
    L(d,3,'M3-10V-30M53-10V-30')+
    R(h,0,-12,56,12,1)+R(d,0,-13,56,4,1)+
    P(r,'M5-47H51L59-32H-3Z')+
    rep(5,i=>P(i%2?'#FFF3D5':r,'M'+(5+i*9.2)+'-47h9.2L'+(9.4+i*12.4)+'-32v3a6.2 6.2 0 0 1-12.4 0v-3Z'))+
    R(d,4,-49,48,3,1)+C(a,30,-17,4)+C(r,20,-17,4),0,k)
}

function amphora({b,ivory,dark},x,y,k){
  const glaze=dark?'#3E79DA':b
  return T(x,y,
    L(glaze,2.7,'M-7-27C-24-34-18-15-9-13M7-27C24-34 18-15 9-13')+
    P(glaze,'M-6 0Q-20-19-9-26Q-4-29-5-36H5Q4-29 9-26Q20-19 6 0Z')+
    L(glaze,3.8,'M-7-36H7')+
    L(ivory,2.2,'M-12-17Q0-13 12-17M-10-10Q0-7 10-10M-4-27L-8-23'),0,k)
}

function canopy({r,d,h,oxide,dark}) {
  const cream=dark?'#F9D89F':'#FFF7E4'
  const stripe=i=>{
    const t=i/8
    const x=477+145*t,y=63-32*t
    const u=423+185*t,v=111-13*t
    return P(i%2?cream:r,'M'+x+' '+y+'l18.25-4.1Q'+(u+46)+' '+(v-12)+' '+(u+23.25)+' '+(v-1.6)+
      'v5.5q-10 18-23.25 1.65V'+v+'Q'+(u+21)+' '+(v-12)+' '+x+' '+y+'Z')
  }
  return P(d,'M438 204V108L600 52V211Z')+
    P(h,'M459 173L484 92L574 78L530 195Z')+
    P(dark?'#623445':oxide,'M511 117L598 98V174L580 181Z')+
    P(d,'M434 204L438 107H444L442 204ZM581 201L575 96H582L590 201Z')+
    L(d,3,'M436 144L472 104M578 131L548 102')+
    rep(8,stripe)+L(d,4,'M475 63L620 31')
}

function shop(c){
  const {amber,ivory,coral,oxide,r,d,h,m,dark}=c
  const shade=dark?'#FEAE66':amber
  return canopy(c)+
    L(d,2.5,'M311 137V74M311 77Q381 128 477 63')+C(r,311,74,3.8)+
    L(d,1.8,'M405 95V100')+
    G('lamp',C(shade,405,109,10)+L(ivory,3,'M402 104Q398 108 402 113')+
      C(shade,359,98,3.7)+C(shade,448,80,3.7))+
    L(d,4,'M401 98H409M401 120H409')+
    P(d,'M381 220L448 199L600 188V220Z')+
    P(m,'M425 178L600 171V220H450Z')+
    P(h,'M449 195L600 184V220H456Z')+
    P(d,'M425 180L449 189L459 220H425Z')+
    P(amber,'M422 180L455 186L600 178V184L454 193L422 186Z')+
    amphora(c,457,181,.68)+amphora(c,487,181,1.26)+
    rep(7,i=>C(i%2?coral:r,525+12*i,172-i*.6,7.4))+
    rep(5,i=>C(i%2?shade:r,535+13*i,160-i*.7,7.3))+
    C(coral,552,149,8)+P('#7AC2A4','M553 143Q555 132 568 133Q565 143 553 143M552 144Q540 144 540 135Q548 135 552 144Z')+
    P(oxide,'M511 168L600 164V180L520 184Z')+
    L(amber,2,'M520 172L598 168')+
    L(m,2,'M465 202L594 195M477 211L594 205')
}

module.exports={
  title:'Market beneath the crater wall',
  title_de:'Markt unter dem Kraterrand',
  alt:'Three striped awnings shade jars and produce at a crater market.',
  alt_de:'Auf einem Markt im Krater liegen Krüge und Früchte im Schatten dreier gestreifter Markisen.',
  ink:'lagoon',
  tracks:[{layer:'lamp',effect:'opacity:.68',seconds:10}],
  draw:c=>terraces(c)+smallStand(c,308,165,.59)+smallStand(c,349,189,.97)+shop(c)
}

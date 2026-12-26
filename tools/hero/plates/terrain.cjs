'use strict'

const {P, L, C, E, R, T, rep, pine} = require('../brush.cjs')
const {orbit} = require('./sky.cjs')

function pines(c,color,...points){
 let s=''
 for(let i=0;i<points.length;i+=3)s+=pine(color,...points.slice(i,i+3))
 return s
}

function bird(c,color,x,y,w,a=0){
 return T(x,y,P(color,'M-20-5Q-10-9 0-1Q8-11 20-8Q8-6 0 4Q-9-5-20-5Z'),a,w/40)
}

function skiff(c,x,y,k=1,angle=0){
 return T(x,y,
  P(c.d,'M-16-5Q3-2 17-6L12 0H-9Z')+
  P(c.i,'M-15-6L-1-26V-8Z')+P(c.b,'M2-22L12-8L2-7Z')+
  L(c.u,1.3,'M-8 3H13M-4 6H2'),angle,k)
}

function shine(c,color,x,y,k){
 return T(x,y,P(color,'M-34 0L42 -2L15 1L24 3L-9 6L5 9H-24L-7 5L-28 4L-6 2Z M13 6H30L21 8Z M-11 14L21 11L5 15Z'),0,k/70)
}

function thin(c,color,x,y,width,angle=0){
 return T(x,y,P(color,'M-50 0Q-16-2 4-2L50-1L14 0L29 1L-14 3L-4 .5Z'),angle,width/100)
}

function rock(c,x,y,k=1,a=0){
 return T(x,y,P(c.h,'M-21 0L-13-10L4-13L17-8L22 0Z')+
  P(c.m,'M-21 0L-13-10L4-13L-4-7Z')+P(c.d,'M-11 0L11-5L8-10L17-8L22 0Z'),a,k)
}

function grass(c,color,x,y,k=1,angle=0){
 return T(x,y,P(color,'M-5 0Q-16-30-38-38Q-20-39-5-17Q-30-58-20-69Q-17-44-4-31Q-9-67 4-81Q-1-51 8-24Q21-63 39-55Q24-54 15-24Q35-45 47-37Q28-33 10 0Z'),angle,k)
}

function reed(c,color,x,y,k=1,angle=0){
 return T(x,y,L(color,2.4,'M0 0Q-3-60 0-122')+R(color,-5,-111,10,39,4.5)+L(c.u,1.3,'M-2-106L-2-89'),angle,k)
}

function leaf(c,color,x,y,k=1,angle=0){
 return T(x,y,P(color,'M0 0Q-39-21 0-81Q30-28 0 0Z')+P(c.t,'M0 0Q-39-21 0-81Q-11-31 0 0Z')+L(c.u,.95,'M-1 0Q-6-40 0-72M-3-18L9-35M-4-35L6-49M-4-26L-13-36'),angle,k)
}

function tuft(c,color,x,y,k=1,angle=0){
 return T(x,y,P(color,'M0 0Q-10-29-12-52Q-16-20 1-3Q21-56 17-70Q18-51 0 0M-4 0Q-8-21-26-31Q-4-24-2 0M3 0Q9-26 34-32Q9-20 6 0Z'),angle,k)
}

function pad(c,color,x,y,k=1,angle=0){
 return T(x,y,P(color,'M49-1C46-13-45-14-49 0C-50 13 37 14 48 3L6 0Z')+L(c.t,1.1,'M-35-3L0 0L-24 5M0 0L18 6')+E(c.f,-21,-4,4,1.4),angle,k)
}

function bud(c,color,x,y,k=1,angle=0){
 return T(x,y,L(color,2.3,'M0 0Q-10-29 0-55')+P(color,'M0-51Q-20-58-2-81Q17-62 0-51Z')+L(c.u,1.1,'M-2-56Q-9-62-4-72'),angle,k)
}

function school(c,color,x,y,k=1,angle=0){
 return T(x,y,P(color,'M-24-7L-14-2Q1-12 17-1Q3 10-14 3L-23 8L-20 1Z'),angle,k)
}

function bubbles(c,color,...points){
 let s=''
 for(let i=0;i<points.length;i+=3){
  const [x,y,r]=points.slice(i,i+3)
  s+=orbit(c,color,x,y,r,r,0,.93)+C(c.i,x-r*.37,y-r*.39,r*.2)
 }
 return s
}

function coral(c,col,x,y,k=1,angle=0){
 return T(x,y,L(col,5,'M0 0L-3-24L6-47L4-64M-3-19L-24-33L-27-48M-16-30L-14-50M2-31L22-46L24-65M23-52L38-58L39-72M5-51L-5-61L-3-75')+
 L(col,3,'M-23-40L-36-48V-56M4-58L16-69M20-44L37-46M-14-41L-6-44')+C(c.i,24,-65,1.8)+C(c.i,-3,-74,1.85),angle,k)
}

function kelp(c,col,x,y,k=1,a=0){
 return T(x,y,P(col,'M0 0C24-67-61-71 6-145C-26-80 46-63 0 0Z')+P(c.u,'M0 0Q15-36-4-79Q24-37 0 0Z'),a,k)
}

function house(c,col,face,x,y,width,height,n=3,floors=2,side=.14){
 const cut=width*side,w=width-cut,dx=w/n,dy=(height-6)/floors
 let out=P(face,'M0 0V-'+height+'h'+width+'v'+height+'Z')+
 P(col,'M0 0V-'+height+'h'+w+'v'+height+'Z')+
 R(face,-1,-height-2,width+2,3)
 for(let row=0;row<floors;row++){
  out+=rep(n,i=>{
   const lit=(3*row+2*i+Math.round(x))%5<2
   return R(lit?(c.dark?c.y:c.w):face,(i+.29)*dx,-height+(row+.29)*dy+2,dx*.42,Math.min(dy*.56,dx*.8))
  })
 }
 return T(x,y,out)
}

function light(c,metal,color,x,y,k=1){
 return T(x,y,L(metal,2.4,'M0 0V-38M-3-3H3')+P(metal,'M-4-31L-8-45L0-51L8-45L4-31Z')+
  P(color,'M-5-43H5L3-34H-3Z')+L(metal,1.3,'M0-44V-32'),0,k)
}

function pane(c,col,x,y,width,height){
 return T(x,y,R(c.d,0,0,width,height)+R(col,1.2,1.2,width-2.4,height-2.4)+L(c.h,1.6,'M0 '+height*.4+'h'+width+'M'+width/2+' 0V'+height)+R(c.d,-2,height,width+4,2.6))
}

function print(c,x,y,k=1,angle=0){
 const rim=P(c.a,'M-31-5Q-4-10 15-10Q36-9 33 0Q31 9 13 8L0 6L-14 3L-32 6Q-37 0-31-5Z')+
 P(c.u,'M-31-5L-18-6L-19 2L-32 4Q-35 1-31-5Z M-11-6Q25-16 32-3Q21-9 1-5L-8-3Z')+
 P(c.w,'M-33 3L-16 1L-14 4L-32 6Z M-14 1Q-1 0 7 3Q19 7 32 0Q28 9 12 9L-13 4Z')
 const sole=rep(4,j=>T(-1+j*7,0,P(c.u,'M-3 -5L-1-5L1-1L-1 2L-3 2L-1-1Z')))
 const snow=P(c.dark?c.f:c.i,'M-35-3L-32 5L-19 3L-9 5L-31 7Q-37 4-35-3Z M0 6Q22 12 34 1Q28 12 0 6Z')
 return T(x,y,'<g opacity="'+(c.dark?'.40':'.61')+'">'+rim+sole+'</g>'+snow,angle,k)
}

function steps(c,ink,count,ax,ay,bx,by,cx,cy,dx,dy){
 const blend=(a,b,t)=>Math.round((a+(b-a)*t)*100)/100
 return rep(count,i=>{
  const t=(i+1)/(count+1)
  const left=[blend(ax,cx,t),blend(ay,cy,t)]
  const right=[blend(bx,dx,t),blend(by,dy,t)]
  const point=f=>left.map((q,j)=>blend(q,right[j],f)).join(' ')
  return L(ink,1.52,'M'+point(.07)+'L'+point(.93))
 })
}

function grain(c,x,y,k=1,angle=0){
 const grain=c.dark?c.y:'#FFB450'
 const seed=P(grain,'M0 -39Q-8 -42 -7 -50Q-1 -48 0 -39Z M0 -44Q7 -46 7 -55Q1 -53 0 -44Z')
 return T(x,y,L(c.d,2.1,'M0 0V-66')+
  P(c.g,'M0-6Q-17-10-17-27Q-3-24 0-6Z M0-18Q15-21 16-37Q1-34 0-18Z')+
  seed+T(0,-10,seed)+T(0,-20,seed)+P(grain,'M0-65Q-7-72 0-83Q7-72 0-65Z'),angle,k)
}

function sprout(c,x,y,k=1,angle=0){
 return T(x,y,P(c.g,'M-1-8Q-21-9-24-25Q-4-26-1-8Z M0-17Q3-36 22-38Q20-22 0-17Z')+
  L(c.d,2.3,'M0 0V-18L11-29M0-8L-11-17'),angle,k)
}

function waterLight(c){
 const band=(strength,color,path)=>'<g opacity="'+strength+'">'+P(color,path)+'</g>'
 const light=c.dark?c.w:c.f
 // Refracted light falls in broken patches. Keep the broad reflections
 // near the surface and let the longest shafts fade into the water.
 const layers=band(.15,light,'M348 116Q373 88 381 52Q462 21 565 53Q544 94 511 132Q483 165 433 174Q353 146 279 209Z')+
 band(.11,light,'M342 145Q384 100 403 39L525 44Q529 74 481 129Q409 122 342 145Z')
 const shaft=(x,y,w,length,drift,alpha)=>{
  const points=(a,b)=>[+(x+w*a-drift*b).toFixed(2),+(y+length*b).toFixed(2)].join(' ')
  return rep(5,j=>{
   const f=1-j*.172
   const d='M'+points(0,0)+'L'+points(1,0)+'L'+points(.76,f*.93)+'Q'+points(.34,f*1.1)+' '+points(.06,f)+'Z'
   return band(alpha,light,d)
  })
 }
 return layers+shaft(403,55,18,59,48,.045)+shaft(426,53,11,101,61,.042)+
  shaft(442,51,30,94,53,.037)+shaft(476,51,13,51,28,.071)+
  shaft(491,46,22,82,32,.048)+shaft(523,49,11,52,21,.037)
}

module.exports = {
  pines, bird, skiff, shine, thin, rock, grass, reed, leaf, tuft, pad, bud, school,
  bubbles, coral, kelp, house, light, pane, print, steps, grain, sprout, waterLight
}

'use strict'

const {P, L, C, E, T, rep, star} = require('../brush.cjs')

function pit(c,body,shade,rim,x,y,k=1,angle=-12){
 return T(x,y,E(rim,0,1.2,12,6)+E(shade,0,-.6,12,5.8)+P(body,'M-10 2Q-4-4 11-2Q6 6-10 2Z'),angle,k)
}

function debris(c,light,base,shade,x,y,k=1,a=0){
 return T(x,y,P(base,'M-12 0L-7-10L4-12L12-5L9 7L-1 10L-9 5Z')+
 P(light,'M-12 0L-7-10L4-12L8-7L-3-7L-6 2Z')+
 P(shade,'M-6 2L5 0L12-5L9 7L-1 10L-9 5Z'),a,k)
}

function lens(c,metal,color,x,y,k=1,a=0){
 return T(x,y,C(c.k,0,0,12)+C(metal,0,0,10)+C(color,0,0,8)+C(c.i,2,-3,3)+C(c.i,-3,3,1.4),a,k)
}

function orbit(c,color,x,y,rx,ry,angle,w=1,dash=0,...stops){
 const orbit='<ellipse fill="none" stroke="'+color+'" stroke-width="'+w+'" rx="'+rx+'" ry="'+ry+'" stroke-linecap="round"'+(dash?' stroke-dasharray=".1 '+dash+'"':'')+'/>'
 const nodes=stops.map(alpha=>{const a=alpha*Math.PI/180
 return C(color,+(rx*Math.cos(a)).toFixed(2),+(ry*Math.sin(a)).toFixed(2),w*2.35)
 }).join('')
 return T(x,y,orbit+nodes,angle)
}

function arc(c,color,x,y,r,start,end,w=1,dash=0){
 const point=a=>[Math.cos(a*Math.PI/180),Math.sin(a*Math.PI/180)].map(v=>+(v*r).toFixed(2))
 return T(x,y,L(color,w,'M'+point(start).join(' ')+'A'+r+' '+r+' 0 '+(Math.abs(end-start)>180?1:0)+' '+(end>start?1:0)+' '+point(end).join(' '),dash?'.15 '+dash:''))
}

function target(c,color,x,y,k=1){
 return T(x,y,C(c.p,0,0,8)+C(color,0,0,6.6)+C(c.p,0,0,4.9)+C(color,0,0,2.4),0,k)
}

function ticks(c,color,x,y,r,count,start=0,end=360,len=4,w=1){
 return T(x,y,rep(count,i=>T(0,0,L(color,w,'M0 '+(-r)+'v'+(i%3===0?len*1.6:len)),start+(end-start)*i/count)))
}

function beacon(c,color,x,y,k=1){
 return T(x,y,star(color,0,0,13)+star(c.p,0,0,6),0,k)
}

function crescent(c,color,x,y,r,angle=0){
 return T(x,y,P(color,'M-45-21A50 50 0 1 0 45-21C41 26-40 26-45-21Z'),angle,r/50)
}

function dust(c,col,x,y,cx,cy,ex,ey,width,count,radius=1){
 const fmt=v=>Math.round(v*10)/10
 // Keep the irregular filament attached to the quadratic arc on both sides.
 return rep(count,i=>{
  const t=(i+.5)/count,s=1-t
  const spread=width*(.32+Math.sin(Math.PI*t)*.68)
  const xx=fmt(s*s*x+2*s*t*cx+t*t*ex+spread*Math.sin(i*8.789))
  const yy=fmt(s*s*y+2*s*t*cy+t*t*ey+spread*Math.cos(i*13.97))
  return C(col,xx,yy,fmt(radius*(.51+(i*19%13)/13)))
 })
}

function dish(c,x,y,angle,k=1){
 const support=c.dark?c.w:c.d
 const metal=c.dark?c.u:c.d
 return T(x,y,P(metal,'M-19 -12Q-15 0 0 1Q15 0 19 -12Q0 -5 -19 -12Z')+
 P(c.b,'M-19 -12Q0 -8 19 -12Q0 -3 -19 -12Z')+
 L(support,1.53,'M-18 -12L0 -29L18 -12M0 -29V-9')+
 C(c.b,0,-29,3.8)+C(c.i,0,-29,1.6)+
 arc(c,c.b,0,-29,14,-115,-65,2.1)+arc(c,c.b,0,-29,21,-115,-65,1.85),angle,k)
}

module.exports = {
  pit, debris, lens, orbit, arc, target, ticks, beacon, crescent, dust, dish
}

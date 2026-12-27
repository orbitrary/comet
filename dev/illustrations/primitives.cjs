// Draw the subject in a local 120 × 120 coordinate system.
// Use red as the base colour. Details follow the light or dark paper colour.
'use strict'
const CORE='black-hole-core', D='on-primary', R='primary', W='background-primary', A='accent', I='text-primary', S='text-secondary'
const palette={[CORE]:'#0A1426',[D]:'#0A1426',[R]:'#F33E2E',[A]:'#1559E9',[W]:'#FFFEFA',[I]:'#101D33',[S]:'#495974'}
const col=(c,k='fill')=>{
  if(!palette[c]) throw Error('Unbekannte Farbe '+c)
  const v=palette[c]
  return k+'="'+v+'" style="'+k+':var(--orb-'+c+',var(--color-'+c+','+v+'))"'
}
const p=(d,c=R)=>'<path d="'+d+'" '+col(c)+'/>'
const l=(d,w=6,c=W,dash='')=>'<path d="'+d+'" fill="none" '+col(c,'stroke')+' stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>'
const dot=(x,y,r,c=W)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" '+col(c)+'/>'
const disc=(x=60,y=60,r=51,c=R)=>dot(x,y,r,c)
const oval=(x,y,rx,ry,c=R,w=0)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" '+(w?'fill="none" '+col(c,'stroke')+' stroke-width="'+w+'"':col(c))+'/>'
const ring=(x,y,r,w=5,c=W)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" '+col(c,'stroke')+' stroke-width="'+w+'"/>'
const box=(x,y,w,h,r=8,c=R)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" '+col(c)+'/>'
const transform=(t,s)=>'<g transform="'+t+'">'+s+'</g>'
const g=(a,s,x=60,y=60)=>transform('rotate('+a+' '+x+' '+y+')',s)
const tr=(x,y,s,k=1)=>transform('translate('+x+' '+y+')'+(k===1?'':' scale('+k+')'),s)
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const star=(x,y,r,c=W)=>tr(x,y,p('M0-10Q1-1 10 0Q1 1 0 10Q-1 1-10 0Q-1-1 0-10',c),r/10)
const gear=(x,y,r,c=R)=>tr(x,y,p('M0-10 2.8-3 10-3 4.3 1.6 6.4 9 0 4.8-6.4 9-4.3 1.6-10-3-2.8-3Z',c),r/10)
const sun=(x,y,r,c=R)=>disc(x,y,r,c)+rep(12,i=>g(i*30,l('M'+x+' '+(y-r-8)+'v-7',5,c),x,y))
const layer=(name,s)=>'  <g data-layer="'+name+'">\n    '+s.replace(/></g,'>\n    <')+'\n  </g>\n'
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
module.exports={CORE,D,R,W,A,I,S,palette,col,p,l,dot,disc,oval,ring,box,transform,g,tr,rep,star,gear,sun,layer,esc}


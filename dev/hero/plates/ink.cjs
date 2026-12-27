'use strict'
const {inks,P,L,C,E,R,star,pine,fleck}=require('../brush.cjs')
const motifs=require('./motifs.cjs')

// All coordinates here are in 600 × 220 drawing space. The base drawing uses
// the same inks as its neighbours, with a few local materials for night lighting.
function inkSet(palette,dark){
 const c=inks(palette,dark)
 return {...c,i:'#FFF9EC',k:'#091729',e:'#FFFFFF',o:c.oxide,s:c.sand,y:c.amber,
  c:c.coral,g:c.jade,t:c.kelp,f:dark?'#85DBEC':'#C0F2F1',j:dark?'#3A94CF':'#288ABF',
  x:dark?'#1B304B':'#FFEAD5',z:dark?'#223958':'#DFEBFA',q:dark?'#688DB3':'#2C496C',
  A:dark?c.w:c.d,B:dark?c.a:c.w,F:dark?'#FFDE93':'#FFE5A2',H:dark?'#9CEAE2':'#16777E'}
}

// One coloured outline or surface. The notation also supports repeated
// geometric primitives and independent day and night accents.
function paint(cmd,c){
 if(cmd.startsWith('@')){
  const [name,...args]=cmd.slice(1).split(/\s+/)
  if(!Object.hasOwn(motifs,name))throw Error('Missing component '+name)
  const values=args.map(x=>{
   if(Object.hasOwn(c,x))return c[x]
   if(!Number.isFinite(Number(x)))throw Error('Invalid component argument '+cmd)
   return Number(x)
  })
  return motifs[name](c,...values)
 }
 const key=cmd[0],ink=c[key],s=cmd.slice(1).trim()
 if(typeof ink!=='string')throw Error('Invalid ink '+cmd)
 if(s[0]==='M')return P(ink,s)
 const stroke=s.match(/^([\d.]+)(?:\/([\d. ]+))?M(.+)$/)
 if(stroke)return L(ink,+stroke[1],'M'+stroke[3],stroke[2])
 const symbol=/^[*+~:]/.test(s)?s[0]:''
 const q=(symbol?s.slice(1):s).trim().split(/\s+/).map(Number)
 if(q.some(x=>!Number.isFinite(x)))throw Error('Invalid primitive '+cmd)
 if(symbol==='*')return star(ink,...q)
 if(symbol==='+')return pine(ink,...q)
 if(symbol==='~')return fleck(ink,...q)
 if(symbol===':')return R(ink,...q)
 if(q.length===3)return C(ink,...q)
 if(q.length===4)return E(ink,...q)
 throw Error('Invalid geometry '+cmd)
}
module.exports={inkSet,paint}

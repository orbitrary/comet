// Each short entry supplies the ID and both captions for a drawing in hero/plates/project.art.
// Full-size scenes carry their own ink, motion and geometry. Only Asterism also defines its mark here.
// Primitive syntax: a colour and a space followed by an SVG path, a circle (cx cy r),
// an ellipse (cx cy rx ry) or a four-point star (*x y r). A stroke width after the
// colour turns a path into a line. Prefix ~ marks the only moving layer.
// a=misted, m=middle, h=hill, d=foreground, u=reflection, w=light, p=paper,
// n=ink, r=primary, b=accent, v=warm light. No coordinates depend on a list index.
'use strict'
const fs=require('node:fs'),path=require('node:path')
const {P,L,E,C,star,G}=require('../hero/brush.cjs')
const pen=require('../illustrations/primitives.cjs')
const names=fs.readFileSync(path.join(__dirname,'names.txt'),'utf8').trim().split(/\r?\n/).map(x=>x.split('|'))
const plates=new Map()
function render(source,ink){
 const small=!ink
 const map=ink||{r:pen.R,w:pen.W,p:pen.W,b:pen.A,n:pen.I,d:pen.I,h:pen.S}
 return source.trim().split(/[|\n]/).filter(t=>t.trim()).map(part=>{
  const [,animate,key,width,command]=part.trim().match(/^(~?)([a-z])([\d.]*) (.*)$/)||[]
  const k=map[key]
  if(!k||!command)throw Error('Stroke: '+part)
  const q=command.replace(/^\*/,'').split(' ').map(Number)
  let s
  if(command[0]==='M')s=width?(small?pen.l(command,+width,k):L(k,+width,command)):(small?pen.p(command,k):P(k,command))
  else if(q.some(x=>!Number.isFinite(x)))throw Error('Primitive: '+part)
  else if(command[0]==='*')s=small?pen.star(...q,k):star(k,...q)
  else if(q.length===3)s=small?pen.dot(...q,k):C(k,...q)
  else if(q.length===4)s=small?pen.oval(...q,k):E(k,...q)
  else throw Error('Coordinates: '+part)
  return animate?G('breath',s):s
 }).join('\n').replaceAll('</g>\n\n<g data-layer="breath">','\n')
}
function register([id,...record]){
 if(plates.has(id))throw Error('Repeated identity '+id)
 if(record.length===2){
  const [en,de]=record
  if(!en||!de)throw Error('Missing captions '+id)
  plates.set(id,{en,de})
  return
 }
 const [ink,action,en,de,scene,track,glyph]=record
 if(!scene?.includes('~')||!ink||!action||!en||!de)throw Error('Incomplete scene '+id)
 const entry={ink,action,en,de,draw:inkset=>render(scene,inkset)}
 if(id==='asterism'){
  entry.track=track
  entry.glyph=render(glyph)
 }else if(record.length!==5)throw Error('Unexpected identity data '+id)
 plates.set(id,entry)
}
for(const series of ['bearing','spectra','seeds','voyage','apogee']){
 for(const entry of require('./'+series+'.cjs'))register(entry)
}
const paintings=names.map(([id,title,category])=>{
 if(!plates.has(id))throw Error('Missing plate '+id)
 const p=plates.get(id)
 plates.delete(id)
 return {id,title,category,...p}
})
if(plates.size || !paintings.length)throw Error('Check joined titles and plates')
module.exports=paintings

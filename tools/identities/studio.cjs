// An identity is an authored landscape and a small glyph. They use independent views.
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
for(const series of ['bearing','spectra','seeds','voyage','apogee']){
 for(const [id,ink,action,en,de,scene,track,glyph] of require('./'+series+'.cjs')){
  if(plates.has(id)||!scene.includes('~')||!glyph||!en||!de)throw Error(id)
  plates.set(id,{ink,action,en,de,track,glyph:render(glyph),draw:inkset=>render(scene,inkset)})
 }
}
const paintings=names.map(([id,title,category])=>{
 if(!plates.has(id))throw Error('Missing plate '+id)
 const p=plates.get(id)
 plates.delete(id)
 return {id,title,category,...p}
})
if(plates.size || paintings.length!==50)throw Error('Check joined titles and plates')
module.exports=paintings

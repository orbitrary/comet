'use strict'

const fs=require('node:fs'),path=require('node:path')
const {inkSet,paint}=require('./ink.cjs')
const {G,R,transform}=require('../brush.cjs')

// A plate may retain a selected range of complete original vector layers.
// Preserve nested transforms, so a moving group never gains a fixed transform.
function layers(body){
 let s=body.trim().replace(/^<g data-layer="himmel">\s*<rect [^>]+\/>\s*<\/g>/,'').trim()
 const half=s.startsWith('<g transform="scale(2)">')&&s.endsWith('</g>')
 if(half)s=s.slice('<g transform="scale(2)">'.length,-4)
 const list=[]
 let level=0,start=0
 for(const m of s.matchAll(/<[^>]+>/g)){
  if(!level)start=m.index
  if(m[0]==='</g>')level--
  else if(m[0].startsWith('<g ')||m[0]==='<g>')level++
  if(!level)list.push(s.slice(start,m.index+m[0].length))
 }
 if(level)throw Error('Unbalanced original drawing')
 return {half,list}
}

// The source is made of top-level SVG groups and shapes, never arbitrary XML.
// Ranges are zero-based and end before the second index. A bare "=" keeps all.
function retain(base,cmd){
 const [span,...offsets]=cmd.slice(1).split(/\s+/)
 const range=/^(\d+)(?::(\d*))?$/.exec(span)
 if(span&&!range)throw Error('Invalid layer range '+cmd)
 const first=range?Number(range[1]):0
 const end=!range||range[2]===''?undefined:range[2]===undefined?first+1:Number(range[2])
 const elements=base.list.slice(first,end)
 if(!elements.length)throw Error('Empty original layer '+cmd)
 let result=elements.join('\n')
 if(!base.half)result=transform('scale(.5)',result)
 if(!offsets.length)return result
 const values=offsets.map(Number)
 if(values.length<2||values.length>4||!values.every(Number.isFinite))throw Error('Invalid placement '+cmd)
 const [x,y,k=1,angle=0]=values
 return transform('translate('+x+' '+y+') scale('+k+') rotate('+angle+')',result)
}

const archive=new Map()
function load(dir){
 if(archive.has(dir))return archive.get(dir)
 const file=path.join(__dirname,dir+'.art')
 const source=fs.existsSync(file)?fs.readFileSync(file,'utf8'):''
 const entries=new Map()
 for(const page of source.split(/^\[/m).slice(1)){
  const [header,...lines]=page.trim().split('\n')
  const match=/^([a-z0-9-]+)\s+([a-z]+)(?:\s+([a-z]+))?\]\s*$/.exec(header)
  if(!match)throw Error('Invalid plate header in '+file+' ['+header)
  const [,id,palette,effect='pulse']=match
  if(entries.has(id))throw Error('Repeated plate '+id)
  const commands=lines.join('|').split('|').map(v=>v.trim()).filter(v=>v&&!v.startsWith('//'))
  if(!commands.length)throw Error('Empty plate '+dir+'-'+id)
  entries.set(id,{palette,effect,commands})
 }
 archive.set(dir,entries)
 return entries
}

// Render the base only if this drawing actually retains one of its layers.
function compose(dir,slug,dark,draw,tracks){
 const art=load(dir).get(slug)
 if(!art&&!draw)throw Error('Missing plate '+dir+'-'+slug)
 if(!art)return {body:draw(dark),tracks}
 const c=inkSet(art.palette,dark)
 let base,moving=false
 const shapes=art.commands.map(cmd=>{
  if(cmd[0]==='!'||cmd[0]==='?'){
   if((cmd[0]==='!')!==dark)return ''
   cmd=cmd.slice(1)
  }
  const motion=cmd[0]==='~'
  if(motion)cmd=cmd.slice(1)
  let result
  if(cmd[0]==='='){
   if(!draw)throw Error('No base drawing for '+dir+'-'+slug)
   base??=layers(draw(dark))
   result=retain(base,cmd)
  }else result=cmd.split('&').map(mark=>paint(mark.trim(),c)).join('')
  if(motion){moving=true;return G('scene-light',result)}
  return result
 }).join('\n')
 const selected=tracks.filter(t=>shapes.includes('data-layer="'+t.layer+'"'))
 if(moving)selected.push({layer:'scene-light',action:art.effect})
 if(!selected.length)throw Error('No animated detail in '+slug)
 return {body:G('himmel',R(c.p,0,0,1200,440))+transform('scale(2)',shapes),tracks:selected}
}

module.exports={compose,load}

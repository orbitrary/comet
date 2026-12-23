// Vektorbauteile für Comet. Die ursprünglichen Posen bleiben unter parts/ unangetastet.
const fs=require('node:fs'),path=require('node:path')
const ink='#101D33',fur='#808B9E',stripe='#46536A',red='#F33E2E',blue='#1559E9',paper='#FFF4DF',white='#FFFEFA',silver='#B5C4DF',sky='#CDDAF3',sand='#F1DDBB'
const group=(tf,s)=>'<g transform="'+tf+'">'+s+'</g>'
const place=(x,y,s,angle=0,factor=1)=>group('translate('+x+' '+y+') rotate('+angle+') scale('+factor+')',s)
const pivot=(x,y,angle,obj,scale=1)=>group('translate('+x+' '+y+') rotate('+angle+') scale('+scale+') translate('+(-x)+' '+(-y)+')',obj)
const paint=(fill,stroke,width)=>' fill="'+fill+'"'+(width?' stroke="'+stroke+'" stroke-width="'+width+'"':'')
const shape=(d,fill=ink,stroke=ink,w=0)=>'<path d="'+d+'"'+paint(fill,stroke,w)+'/>'
const solid=(d,fill=paper,w=11)=>shape(d,fill,ink,w)
const line=(d,stroke=ink,w=10)=>shape(d,'none',stroke,w)
const dot=(cx,cy,r,fill=blue,w=0,stroke=ink)=>'<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'"'+paint(fill,stroke,w)+'/>'
const oval=(cx,cy,rx,ry,fill=paper,w=0,stroke=ink)=>'<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'"'+paint(fill,stroke,w)+'/>'
const rect=(x,y,width,height,r=15,fill=paper,w=11,stroke=ink)=>'<rect x="'+x+'" y="'+y+'" width="'+width+'" height="'+height+'" rx="'+r+'"'+paint(fill,stroke,w)+'/>'
const star=(x,y,r,fill=blue,w=0)=>place(x,y,shape('M0-40Q4-6 39 0Q5 6 0 40Q-6 6-39 0Q-5-6 0-40Z',fill,ink,w),0,r/40)
const dashed=(d,c=blue,w=7,pat='1 20')=>'<path fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+pat+'" d="'+d+'"/>'
const tag=(name,s)=>'<g data-part="'+name+'">'+s+'</g>'
const esc=v=>v.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const archives={}
// Scanne die namensgebenden Gruppen der zwölf originalen SVGs. Nur bei diesen
// mitgelieferten, geschlossenen Vorlagen verwenden, nicht mit beliebigen Uploads.
function pieces(name){
 if(archives[name])return archives[name]
 const s=fs.readFileSync(path.join(__dirname,'parts','Comet-'+name+'.svg'),'utf8')
  .replaceAll(/id="komet-[^-"]+?-([^"]+)"/g,'data-part="$1"')
  .replaceAll(/\sid="komet-[^"]+"/g,'')
 const find=(text,name)=>{
   let idx=text.indexOf('<g data-part="'+name+'"')
   if(idx<0)throw Error('Fehlendes Bauteil '+name)
   let n=0
   for(const hit of text.slice(idx).matchAll(/<\/?g(?: |>)[^<]*/g)){
     if(hit[0].startsWith('</g>')){if(!--n)return text.slice(idx,idx+hit.index+4)}
     else n++
   }
   throw Error('Unvollständige Gruppe '+name)
 }
 const blocks={};for(const [,key] of s.matchAll(/data-part="([^"]+)"/g))blocks[key]=find(s,key)
 const cut=(...ids)=>ids.map(id=>{if(!blocks[id])throw Error(name+' / '+id);return blocks[id]}).join('')
 cut.parts=blocks
 cut.edit=(id,edits)=>Object.entries(edits).reduce((svg,[k,next])=>{
   const src=cut(k)
   if(!svg.includes(src))throw Error(id+' enthält '+k+' nicht.')
   return svg.replace(src,next)
 },cut(id))
 return (archives[name]=cut)
}
const eyeOrigin=t=>t.match(/data-pivot="([\d.]+) ([\d.]+)"/)?.slice(1).map(Number)
function stage(meta){
 let counter=0
 const css=[]
 function motion(part,name,frames,duration=7.8,delay=0){
  const key='orb-comet-'+meta.id+'-'+name+'-'+(++counter)
  const style=Object.entries(frames).map(([time,val])=>time.split(',').map(p=>p+'%').join(',')+'{'+(typeof val==='number'?'opacity:'+val:'transform:'+val)+'}').join('')
  css.push('@keyframes '+key+'{'+style+'}\n.'+key+'{animation:'+key+' '+duration+'s ease-in-out '+delay+'s infinite;}')
  return '<g class="'+key+'">'+part+'</g>'
 }
 const turn=(a,x,y)=>'translate('+x+'px,'+y+'px) rotate('+a+'deg) translate('+(-x)+'px,'+(-y)+'px)'
 const move=(dx,dy)=>'translate('+dx+'px,'+dy+'px)'
 const tilt=(obj,name,x,y,a=6,sec=6.8,delay=0)=>motion(obj,name,{'0,33,81,100':turn(0,x,y),50:turn(a,x,y),66:turn(Number((-a*.4).toFixed(3)),x,y)},sec,delay)
 const drift=(obj,name,dx,dy,sec=6.5,delay=0)=>motion(obj,name,{'0,100':move(0,0),50:move(dx,dy)},sec,delay)
 const glint=(obj,name,sec=5.8,delay=0)=>motion(obj,name,{'0,24,52,100':1,34:.15,39:1,45:.45},sec,delay)
 function blink(eye,delay=0){
  const [x,y]=eyeOrigin(eye)
  const scale=s=>'translate('+x+'px,'+y+'px) scale(1,'+s+') translate('+(-x)+'px,'+(-y)+'px)'
  return motion(eye,'blick',{'0,53,56.7,100':scale(1),'54.6,55':scale(.085)},6.9,delay)
 }
 function face(template='Suche',dx=0,dy=0,closed=false){
  const m=pieces(template)
  const lids=closed?line('M988 319Q1020 358 1063 310M1122 288Q1154 317 1187 272',ink,15):
  ['auge-links','auge-rechts'].map(id=>place(dx,dy,blink(m(id)))).join('')
  return m.edit('kopf',{augen:tag('augen',lids)})
 }
 const head=(x,y,angle=0,scale=1,dx=0,dy=0,closed=false)=>place(x,y,group('translate(-1070 -300)',face('Suche',dx,dy,closed)),angle,scale)
 function namedFace(name){
  const p=pieces(name)
  return p.edit('kopf',{'auge-links':blink(p('auge-links')),'auge-rechts':blink(p('auge-rechts'))})
 }
 const tail=(name,range=6,delay=0)=>{
  const t=pieces(name)('schwanz')
  return tilt(t,'schwanz',...eyeOrigin(t),range,5.7,delay)
 }
 const scarf=(name,a=5,sec=6.1)=>{
  const t=pieces(name)('schal-ende')
  return tilt(t,'schal',...eyeOrigin(t),a,sec,.4)
 }
 const build=(scene,animated=true)=>{
  const style=animated?'<style>\n@media screen and (prefers-reduced-motion:no-preference){\n'+css.join('\n')+'\n}\n@media (prefers-reduced-motion:reduce),print{.orb-comet-'+meta.id+' [class^="orb-comet-"]{animation:none!important}}\n</style>\n':''
  const drawing=animated?scene:scene.replaceAll(/ class="orb-comet-[^"]*"/g,'')
  return '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 1280 800" role="img" aria-label="'+esc(meta.alt)+'" class="orb-comet-'+meta.id+'" stroke-linecap="round" stroke-linejoin="round">\n'+style+drawing+'\n</svg>\n'
 }
 return {motion,turn,move,tilt,drift,glint,blink,head,namedFace,tail,scarf,build}
}
// Hand und Körper lassen sich unabhängig versetzen. Die Gesten liegen über dem Objekt.
function grip(x,y,angle=0,factor=1,flip=false){
 const hand=pieces('Post')('pfote-links')
 return place(x,y,group((flip?'scale(-1 1) ':'')+'translate(-390 -490)',hand),angle,factor)
}
function paw(x,y,angle=0,factor=1,flip=false){
 const hand=pieces('Schlaf')('pfote-links')
 return place(x,y,group((flip?'scale(-1 1) ':'')+'translate(-191 -466)',hand),angle,factor)
}
function standing({tail,scarf},flip=false){
 const w=pieces('Winken')
 const sw=group('translate(-718 -6) rotate(-1 1183 630)',tail('Winken',flip?-6:6))
 return sw+scarf('Winken')+w('koerper','hinterpfote-links','hinterpfote-rechts','schal')
}
module.exports={ink,fur,stripe,red,blue,white,paper,silver,sky,sand,group,place,pivot,shape,solid,line,dot,oval,rect,star,dashed,tag,pieces,stage,grip,paw,standing}


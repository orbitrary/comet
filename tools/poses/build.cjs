// Build the selectable square poses independently of page and state copy.
const fs=require('node:fs'),path=require('node:path')
const root=path.resolve(__dirname,'../..')
const {stage}=require('../states/figur.cjs')
const output=(file,src)=>{
 const target=path.join(root,file)
 if(/\.svg$/.test(file)&&(/(?:\bid="|<script\b|\bNaN\b|\bundefined\b|\bnull\b)/.test(src)||!src.includes('aria-label=')))throw Error('Invalid SVG '+file)
 fs.mkdirSync(path.dirname(target),{recursive:true})
 fs.writeFileSync(target,src)
 return file
}
function pair(meta,svg,still){
 const filename='/Comet-'+meta.id[0].toUpperCase()+meta.id.slice(1)+'.svg'
 if(!svg.includes('prefers-reduced-motion')||!svg.includes('@keyframes')||still.includes('@keyframes'))throw Error('Check motion for '+meta.id)
 return {...meta,path:output('assets/comet/poses/Animiert'+filename,svg),static:output('assets/comet/poses/Statisch'+filename,still)}
}
const original={
 code:['Code','Comet types on a laptop. A blue dot floats above the screen.'],
 kiste:['In the box','Comet is upside down in a box. The blue dot has already escaped.'],
 orbit:['Orbit','Comet sits on a red ringed planet and reaches for the dot.'],
 pause:['Coffee break','Comet holds a blue cup and listens to music with his eyes closed.'],
 post:['Mail','Comet delivers a letter with a blue seal.'],
 schlaf:['Moon nap','Comet sleeps on a crescent moon with the dot between his paws.'],
 seil:['On a rope','Comet hangs by his tail and reaches out with both paws.'],
 sprung:['Leap','Comet leaps after the blue dot.'],
 suche:['Search','Comet looks for the blue dot resting on his head.'],
 versteck:['Hiding','Comet peeks in from the right, watching the blue dot.'],
 wartung:['Repairs','Comet carries an oversized wrench.'],
 winken:['Wave','Comet winks and waves hello.']
}
const list=Object.entries(original).map(([id,[title,alt]])=>{
 const title_de=id[0].toUpperCase()+id.slice(1)
 const read=dir=>fs.readFileSync(path.join(__dirname,'originals',dir,'Comet-'+title_de+'.svg'),'utf8')
 const active=read('Animiert'),alt_de=active.match(/aria-label="([^"]+)"/)[1]
 // Scope keyframes to pose names. Use classes so inline copies never duplicate an ID.
 const prepare=v=>v.replace(/aria-label="[^"]+"/,'aria-label="'+alt+'"')
  .replaceAll('id="komet-','class="komet-').replaceAll('#komet-','.komet-')
  .replace('@media (prefers-reduced-motion: no-preference)','@media screen and (prefers-reduced-motion: no-preference)')
 return pair({id,title,title_de,category:'Original poses',category_de:'Originalposen',alt,alt_de},prepare(active),prepare(read('Statisch')))
})
const ids=new Set(Object.keys(original))
const crop=require('./crop.json')
for(const section of ['field','studio','break','ninja']){
 const {category,category_de,scenes}=require('./'+section+'.cjs')
 for(const [id,[title,title_de,alt,alt_de,render]] of Object.entries(scenes)){
  if(!/^[a-z0-9-]+$/.test(id)||ids.has(id))throw Error(id)
  ids.add(id)
  const c=stage({id:'pose-'+id,alt})
  const scene=render(c),[x,y,size]=crop[id]||[110,-130,1060]
  const square=active=>c.build(scene,active).replace('width="320" height="200" viewBox="0 0 1280 800"',
   'width="768" height="768" viewBox="'+x+' '+y+' '+size+' '+size+'"')
  list.push(pair({id,title,title_de,category,category_de,alt,alt_de},square(true),square(false)))
 }
}
output('catalog/poses.json',JSON.stringify(list,null,2)+'\n')
console.log('Comet · '+list.length+' poses in motion and at rest')

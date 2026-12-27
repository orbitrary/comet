// Build the selectable square poses independently of page and state copy.
const {readPose,stage}=require('../states/figur.cjs')
const output=require('../mascot-output.cjs')
function savePose(meta,svg){
 if(!svg.includes('prefers-reduced-motion')||!svg.includes('@keyframes'))throw Error('Check motion for '+meta.id)
 return {...meta,path:output('assets/comet/poses/'+meta.id+'.svg',svg)}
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
 const source=readPose(id),alt_de=source.match(/aria-label="([^"]+)"/)[1]
 const svg=source.replace(/aria-label="[^"]+"/,'aria-label="'+alt+'"')
 return savePose({id,title,title_de,category:'Original poses',category_de:'Originalposen',alt,alt_de},svg)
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
  const svg=c.build(scene,{width:768,height:768,viewBox:[x,y,size,size].join(' ')})
  list.push(savePose({id,title,title_de,category,category_de,alt,alt_de},svg))
 }
}
output('dev/catalog/poses.json',JSON.stringify(list,null,2)+'\n')
console.log('Comet · '+list.length+' poses')

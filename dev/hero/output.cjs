// Static SVG attributes for publishing. Optional, scoped CSS when the art is embedded inline.
const {compose}=require('./plates/compose.cjs')
const fs=require('node:fs'),path=require('node:path')
const root=path.resolve(__dirname,'../..')
const escape=x=>x.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const motion={
 track:['transform:translate(5px,-1px)',15],
 glide:['transform:translate(6px,-3px)',17],
 drift:['transform:translate(-5px,3px)',17],
 rise:['transform:translateY(-3px)',24],
 // Hide the droplets before resetting them below their starting position.
 upstream:[{'42%':'opacity:0;transform:translateY(-11px)','58%':'opacity:0;transform:translateY(11px)'},8],
 lift:['transform:translateY(-5px)',14],
 wash:['transform:translateX(4px)',13],
 sail:['transform:translateX(-8px)',24],
 pulse:['opacity:.79',11],
 soft:['opacity:.93',12],
 wink:['opacity:.48',8],
 turn:['transform:rotate(3deg)',17,'50% 50%'],
 sway:['transform:rotate(1.7deg)',12,'50% 100%'],
 hang:['transform:rotate(-4deg)',12,'50% 0%'],
 pendulum:['transform:rotate(5deg)',12,'4% 0%'],
 pan:['transform:rotate(-8deg)',19,'50% 50%'],
 swing:['transform:rotate(5deg)',9,'50% 0%'],
 flicker:['transform:scale(1.07,.95)',7,'50% 100%'],
 expand:['transform:scale(1.04)',18,'50% 50%']
}
function write(file,text){
 const full=path.join(root,file)
 if(fs.existsSync(full)&&fs.readFileSync(full,'utf8')===text+'\n')return
 if(process.argv.includes('--check'))throw Error('Missing or outdated file: '+file)
 fs.mkdirSync(path.dirname(full),{recursive:true})
 fs.writeFileSync(full,text+'\n')
}
function animation(prefix,key,scope,body,track) {
 const {layer,action}=track
 const [effect,time,origin]=action ? motion[action]||[] : [track.effect,track.seconds,track.origin]
 if(!effect||!Number.isFinite(time)||time<=0||!body.includes('data-layer="'+layer+'"'))throw Error(key+' motion '+layer)
 const tag=prefix+'-'+key+'-'+(action||layer)
 const rule=(origin?'transform-box:fill-box;transform-origin:'+origin+';':'')+'animation:'+tag+' '+time+'s ease-in-out infinite'
 const stops=typeof effect==='string'?{'50%':effect}:effect
 const frames=Object.entries(stops).map(([time,style])=>time+'{'+style+'}').join('')
 return '@keyframes '+tag+'{'+frames+'}\n'+
  '.hero-motion '+scope+' [data-layer="'+layer+'"]{'+rule+'}\n'
}
function collection(prefix,colors) {
 const rows=[]
 const families=new Map()
 const at=process.argv.indexOf('--only')
 const only=at<0 ? null : process.argv[at+1]
 if(at>=0&&(!only||!/^[a-z0-9-]+$/.test(only)))throw Error('Use --only <existing-id>')
 const previous=only ? JSON.parse(fs.readFileSync(path.join(root,'dev/catalog/hero.json'),'utf8')) : []
 const slot=only ? previous.findIndex(o=>o.id===only) : -1
 if(only&&slot<0)throw Error('Unknown panorama: '+only)
 function add(dir,slug,category,category_de,title,title_de,alt,alt_de,tracks,draw){
  if(!/^[a-z0-9-]+$/.test(dir+slug))throw Error('Slug: '+slug)
  const id=dir+'-'+slug
  families.set(dir,[category,category_de])
  if(only&&id!==only)return
  if(rows.some(a=>a.id===id)||![category,category_de,title,title_de,alt,alt_de].every(x=>x))throw Error(id)
  if((draw&&!tracks.length)||new Set(tracks.map(t=>t.layer)).size!==tracks.length)throw Error(id+' motion layers')
  const file='images/hero/'+dir+'/'+slug
  const data={id,title,title_de,category,category_de,path:file+'-light.svg',dark:file+'-dark.svg',alt,alt_de}
  if(only&&(data.path!==previous[slot].path||data.dark!==previous[slot].dark))throw Error('Changed asset path: '+id)
  for(const dark of [false,true]){
   const key=id+'-'+(dark?'dark':'light')
   const scope='[data-orb-hero="'+key+'"]'
   const map=colors[+dark]
   const styles=new Set()
   const picture=compose(dir,slug,dark,draw,tracks)
   const body=picture.body.replace(/(fill|stroke)="(#[\dA-F]{6})"/gi,(m,k,raw)=>{
    const token=map[raw.toUpperCase()]
    if(!token)return m
    styles.add(scope+' [data-'+k+'="'+token+'"]{'+k+':var(--orb-'+token+','+raw+')}') 
    return m+' data-'+k+'="'+token+'"'
   })
   if(!body||/undefined|NaN|Infinity|<script|<image|<svg/.test(body))throw Error(key+' drawing')
   const style='<style>\n@supports (color: var(--orb-test)) {\n'+[...styles].join('\n')+'\n}\n'+
    '@media screen and (prefers-reduced-motion:no-preference){\n'+
    picture.tracks.map(track=>animation(prefix,key,scope,body,track)).join('')+'}\n</style>\n'
   const svg='<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="440" viewBox="0 0 1200 440" role="img" aria-label="'+escape(alt)+'"><title>'+escape(title)+'</title>\n'+style+'<g data-orb-hero="'+key+'">\n'+body+'\n</g>\n</svg>'
   write(dark?data.dark:data.path,svg)
  }
  rows.push(data)
 }
 return {add,families,save(){
  if(only){
   if(rows.length!==1)throw Error('Expected one drawing for '+only)
   previous[slot]=rows[0]
   write('dev/catalog/hero.json',JSON.stringify(previous,null,2))
   console.log(only+' · one panorama, both modes')
   return
  }
  if(!rows.length)throw Error('Empty panorama collection')
  write('dev/catalog/hero.json',JSON.stringify(rows,null,2))
  console.log(rows.length+' hero scenes · '+2*rows.length+' SVGs')
 }}
}
module.exports=collection

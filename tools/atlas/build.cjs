const fs=require('node:fs'),path=require('node:path')
const {execFileSync}=require('node:child_process')
const dest=path.resolve(process.argv[2]||'Aurora-Comet-Atlas.html')
process.chdir(path.join(__dirname,'../../..'))
const read=f=>fs.readFileSync(f,'utf8')
const data={aurora:{},comet:{},images:{},palette:{}}
const store=(theme,url)=>{
 if(data.images[url] && data.images[url]!==read(theme+'/'+url))throw Error('Asset collision '+url)
 return data.images[url]??=read(theme+'/'+url)
}
for(let theme of ['aurora','comet']){
 const index=data[theme]
 for(let set of ['hero','illustrations','icons','states','poses','identities','colors']){
  let file=theme+'/catalog/'+set+'.json'
  if(!fs.existsSync(file))continue
  let rows=JSON.parse(read(file))
  if(set==='colors'){Object.assign(data.palette,rows);continue}
  for(let item of rows)for(let k of ['path','dark','comet','illustration','static'])if(item[k])store(theme,item[k])
  index[set]=rows
 }
 index.brand=['wordmark','mark','app','maskable','wordmark-dark','mark-dark','wordmark-white','wordmark-black'].map((id,i)=>{
  const p='assets/brand/'+(theme==='comet'?'orbitrary/':'')+id+'.svg'
  const name=theme+'/'+p
  data.images[name]=read(name)
  return {id,title:['Wortmarke','Bildmarke','App-Icon','Maskierbares Icon','Wortmarke · Nacht','Bildmarke · Nacht','Wortmarke · Weiß','Wortmarke · Schwarz'][i],path:name}
 })
}
let t=data.comet
t.icons=data.aurora.icons
t.profiles=fs.readdirSync('comet/assets/profiles').sort().filter(k=>k.endsWith('.svg')).map((k,i)=>{
 let p='assets/profiles/'+k;store('comet',p)
 return {title:['Versteck','Nachtwache','Kopfüber','Durchblick'][i],id:k.slice(0,-4),path:p}
})
let temp=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'atlas-comet-'))
execFileSync('php',['comet/tools/avatars/avatar.php','--batch',temp,'250'])
t.avatars=fs.readdirSync(temp).filter(k=>k.endsWith('.svg')).sort().map((file,i)=>{
 let p='avatars/'+file;data.images[p]=read(temp+'/'+file)
 return {title:'Comet '+(i+1),id:file.slice(0,-4),path:p}
})
fs.rmSync(temp,{recursive:true})
let fonts=''
for(let [name,slug] of [['NunitoSans','nunito-sans'],['SpaceGrotesk','space-grotesk']]){
 const src=fs.readFileSync('aurora/assets/fonts/'+name+'/'+slug+'-latin-wght-normal.woff2')
 fonts+='@font-face{font-family:'+name+';font-weight:300 900;font-display:swap;src:url(data:font/woff2;base64,'+src.toString('base64')+') format("woff2")}'
}
const base='comet/tools/atlas/'
const html=read(base+'index.html').replace('/*STYLES*/',()=>fonts+read(base+'atlas.css')).replace('/*CODE*/',()=>read(base+'atlas.js')).replace('/*DATA*/',()=>JSON.stringify(data).replaceAll('</script','<\\/script'))
fs.writeFileSync(dest,html)
console.log(Object.keys(data.images).length,'sources',html.length,'characters')

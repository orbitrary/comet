// node tools/states/build.cjs
const fs=require('node:fs'),path=require('node:path')
const root=path.resolve(__dirname,'../..')
const {stage}=require('./figur.cjs')
const {draw}=require('./zeichen.cjs')
const scenes={...require('./szenen.cjs'),...require('./extra.cjs')}
const labels=require('./labels.json')
const list=require('./content.json').map(x=>({...x,...labels[x.id]}))
const ids=new Set()
function save(file,content) {
 if(!content.startsWith('[')&&(/\b(undefined|NaN|null)\b|<script\b|\bid="/.test(content)||!content.includes('aria-label=')))throw Error('Ungültige Ausgabe: '+file)
 const to=path.join(root,file)
 fs.mkdirSync(path.dirname(to),{recursive:true})
 fs.writeFileSync(to,content)
 return file
}
const items=list.map((meta,i)=>{
 const {id,...entry}=meta
 if(ids.has(id)||!/^[-a-z0-9]+$/.test(id))throw Error('ID prüfen: '+id)
 ids.add(id)
 if(!meta.alt||!meta.alt_de)throw Error('Missing description for '+id)
 const context=stage(meta)
 const scene=scenes[id](context)
 return {id,...entry,
   path:save('assets/illustrations/comet-states/'+id+'.svg',draw(meta,i)),
   comet:save('assets/comet/states/'+id+'.svg',context.build(scene)),
   static:save('assets/comet/static/'+id+'.svg',context.build(scene,false))}
})
save('catalog/states.json',JSON.stringify(items,null,2)+'\n')
console.log(items.length+' Zustände mit Symbolbild, Comet und Standbild erstellt.')


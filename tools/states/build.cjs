const fs=require('node:fs'),path=require('node:path')
const save=require('../mascot-output.cjs')
const {stage}=require('./figur.cjs')
const {draw}=require('./zeichen.cjs')
const scenes={...require('./szenen.cjs'),...require('./extra.cjs')}
const labels=require('./labels.json')

// Aurora owns the shared copy. A standalone art checkout can still redraw
// the mascot using the last published text. Only include states with a pose.
const source=path.resolve(__dirname,'../../../aurora/tools/states/content.json')
const copy=fs.existsSync(source) ? require(source) : require('../../catalog/states.json')
const list=copy.filter(row=>Object.hasOwn(labels,row.id)).map(row=>{
 const {id,category,title,body,action,category_de,title_de,body_de,action_de}=row
 return {id,category,title,body,action,category_de,title_de,body_de,action_de,...labels[id]}
})
const ids=new Set(list.map(row=>row.id))
if(ids.size!==list.length||!ids.size)throw Error('Missing or duplicate states')
for(const id of Object.keys(labels)){
 if(!ids.has(id))throw Error('Missing shared state copy for '+id+'. Rebuild with Aurora installed.')
}
const items=list.map(meta=>{
 const {id,...entry}=meta
 if(!/^[-a-z0-9]+$/.test(id))throw Error('Invalid state ID: '+id)
 if(!meta.alt||!meta.alt_de)throw Error('Missing description for '+id)
 const context=stage(meta)
 const scene=scenes[id](context)
 return {id,...entry,
   path:save('assets/illustrations/comet-states/'+id+'.svg',draw(meta)),
   comet:save('assets/comet/states/'+id+'.svg',context.build(scene)),
   static:save('assets/comet/static/'+id+'.svg',context.build(scene,false))}
})
save('catalog/states.json',JSON.stringify(items,null,2)+'\n')
console.log(items.length+' Comet states with illustrations and both mascot variants')


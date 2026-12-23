// Run from a working copy. Generated files are replaced, no old files removed.
const path=require('node:path')
const {stage}=require('./brush.cjs')
const legacy=require('./legacy.cjs')
const library=require('./output.cjs')('comet',[
 {'#F33E2E':'primary','#1559E9':'accent','#FFF9EF':'background-secondary','#101D33':'text-primary'},
 {'#FF5041':'primary','#76B8FF':'accent','#101D33':'background-secondary','#FFF9EF':'text-primary'}
])
function add(dir,category_de,slug,title_de,alt_de,draw){
 const {category,title,alt,layer,motion}=legacy[dir+'-'+slug]
 library.add(dir,slug,category,category_de,title,title_de,alt,alt_de,layer,motion,draw)
}
const quiet=require('./classics/ruhe.cjs')
for(const [i,row] of quiet.M.entries()) {
 const slug=['orbit','tides','airmail','broadcast','pass','crescent'][i]
 add('quiet','Leise Horizonte',slug,row.name,row.desc,d=>quiet.draw(row.id,d).replace(/^[\s\S]*?<svg[^>]*>/,'').replace(/<\/svg>\s*$/,''))
}
const families={coasts:'Küsten',summits:'Gipfel',flight:'Luftwege',wilds:'Wildnis',places:'Bauwerke',cosmos:'Himmelsmechanik'}
for(const [dir,category] of Object.entries(families)){
 const file=path.join(__dirname,dir+'.cjs')
 for(const [slug,title,alt,f,draw] of require(file))
  add(dir,category,slug,title,alt,dark=>stage(f,{dark,draw}))
}
for(const {id,source,line,horizon} of require('./classics/index.json')){
 add('lines','Bahnlinien',...line,dark=>require('./classics/bahnlinien.cjs').draw(id,dark))
 add('horizons','Horizonte',...horizon,dark=>require('./classics/'+source+'.cjs').draw(id,dark))
}
for(const book of ['project','frontier']){
 for(const [i,[id,title,title_de,alt,alt_de,ink,layer,action,draw]] of require('./'+book+'.cjs').entries()){
  const [dir,en,de]=book==='project'?['project','Celestial names','Himmelsnamen']:
    i<10?['habitat','Habitats','Lebensräume']:i<20?['district','Districts','Viertel']:i<28?['route','On the way','Unterwegs']:['beyond','Deep sky','Tiefer Himmel']
  library.add(dir,id,en,de,title,title_de,alt,alt_de,layer,action,dark=>stage(ink,{dark,draw}))
 }
}
// Compose the picture at full size. The drawing owns the complete horizon.
for(const [id,title,title_de,alt,alt_de,layerInk,layer,action,draw] of require('./tidal.cjs')){
 library.add('tidal',id,'Tidal studies','Gezeiten',title,title_de,alt,alt_de,layer,action,
   dark=>stage(layerInk,{dark,draw}))
}
library.save()

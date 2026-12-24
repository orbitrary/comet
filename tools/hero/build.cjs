// Run from a working copy. Generated files are replaced, no old files removed.
const {stage}=require('./brush.cjs')
const captions=require('./captions.cjs')
const library=require('./output.cjs')('comet',[
 {'#F33E2E':'primary','#1559E9':'accent','#FFF9EF':'background-secondary','#101D33':'text-primary','#495974':'text-secondary'},
 {'#FF5041':'primary','#76B8FF':'accent','#101D33':'background-secondary','#FFF9EF':'text-primary','#B5C4DF':'text-secondary'}
])
function add(dir,category_de,slug,title_de,alt_de,draw){
 const {category,title,alt,layer,motion}=captions[dir+'-'+slug]
 library.add(dir,slug,category,category_de,title,title_de,alt,alt_de,[{layer,action:motion}],draw)
}
const quiet=require('./classics/ruhe.cjs')
for(const {id,name,desc} of quiet.scenes) {
 add('quiet','Leise Horizonte',id,name,desc,dark=>quiet.draw(id,dark))
}
const families={coasts:'Küsten',summits:'Gipfel',flight:'Luftwege',wilds:'Wildnis',places:'Bauwerke',cosmos:'Himmelsmechanik'}
for(const [dir,category] of Object.entries(families)){
 for(const [slug,title,alt,f,draw] of require('./'+dir+'.cjs'))
  add(dir,category,slug,title,alt,dark=>stage(f,{dark,draw}))
}
for(const {id,source,line,horizon} of require('./classics/index.json')){
 add('lines','Bahnlinien',...line,dark=>require('./classics/bahnlinien.cjs').draw(id,dark))
 add('horizons','Horizonte',...horizon,dark=>require('./classics/'+source+'.cjs').draw(id,dark))
}
function addScene(dir, en, de, [id, title, title_de, alt, alt_de, ink, layer, action, draw]) {
  library.add(dir, id, en, de, title, title_de, alt, alt_de, [{layer, action}], dark => stage(ink, {dark, draw}))
}

for (const scene of require('./project.cjs')) addScene('project', 'Celestial names', 'Himmelsnamen', scene)
for (const entry of require('./frontier.cjs')) addScene(...entry)
for (const scene of require('./tidal.cjs')) addScene('tidal', 'Tidal studies', 'Gezeiten', scene)
require('./scenes.cjs')(library)
library.save()

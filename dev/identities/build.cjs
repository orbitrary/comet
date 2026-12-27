'use strict'
// Descriptions belong to the images. A project does not get a purpose assigned here.
const fs=require('node:fs'),path=require('node:path')
const root=path.resolve(__dirname,'../..')
const paintings=[...require('./studio.cjs'),...require('./outer.cjs')]
const catalog=name=>new Map(JSON.parse(fs.readFileSync(path.join(root,'dev/catalog',name+'.json'),'utf8')).map(row=>[row.id,row]))
const categories={
 Star:'Stern',Moon:'Mond',Constellation:'Sternbild',Asterism:'Asterismus','Solar path':'Sonnenbahn',
 'Kuiper belt object':'Kuipergürtelobjekt','Historical constellation':'Historisches Sternbild'
}
const heroes=catalog('hero'),images=catalog('illustrations'),seen=new Set()
const entries=paintings.map(({id:slug,title,category,en,de})=>{
 const id='project-'+slug,category_de=categories[category],h=heroes.get(id),img=images.get(id)
 if(!h || !img || !title || !category_de || seen.has(title) || h.title!==title || img.title!==title || h.alt!==en || h.alt_de!==de) throw Error('Rebuild project artwork for '+id)
 seen.add(title)
 for(const p of [h.path,h.dark,img.path]){
  if(!/^(?:images\/hero|assets\/illustrations)\/project\/[a-z-]+\.svg$/.test(p)||!fs.existsSync(path.join(root,p))) throw Error('Invalid project artwork '+p)
 }
 return {id,title,title_de:title,category,category_de,path:h.path,dark:h.dark,illustration:img.path,description:en,description_de:de}
})
function output(p,s){
 const dst=path.join(root,p)
 if(process.argv.includes('--check')){if(fs.readFileSync(dst,'utf8')!==s) throw Error('Outdated file '+p)}
 else if(!fs.existsSync(dst)||fs.readFileSync(dst,'utf8')!==s) fs.writeFileSync(dst,s)
}
const intro=[
 '# Celestial names',
 '',
 'Each of the '+entries.length+' names pairs a panorama in two brightness modes with a small illustration. Use the same ID in `hero.art` for the [panorama](Hero.md) and `orb.art` for the [illustration](Illustrations.md) on a standard page. For example, `project-azimuth` selects Pyxis. The ID stays the same in every language.',
 '',
 'Choose the name and artwork independently of any project purpose. The drawings interpret the names freely. Star positions and paths are schematic. Check name and domain availability before adopting a public identity.',
 '',
 '| Name | Origin | ID | Artwork |',
 '| --- | --- | --- | --- |',
 ...entries.map(o=>'| **'+o.title+'** | '+o.category+' | `'+o.id+'` | [Day](../'+o.path+') · [Night](../'+o.dark+') · [Illustration](../'+o.illustration+') |'),
 '',
 '## Name references',
 '',
 '- [IAU Working Group on Star Names](https://exopla.net/star-names/modern-iau-star-names/)',
 '- [IAU constellations](https://www.iau.org/IAU/IAU/Astronomy-FAQs/Constellations.aspx)',
 '- [NASA JPL satellite names](https://ssd.jpl.nasa.gov/sats/discovery.html)',
 '- [NASA on Arrokoth](https://science.nasa.gov/solar-system/kuiper-belt/arrokoth-2014-mu69/facts/)',
 '- Historical constellations: [Noctua](https://www.lindahall.org/experience/digital-exhibitions/further-out/10-jamieson-alexander/), [Quadrans](https://penelope.uchicago.edu/Thayer/E/Gazetteer/Topics/astronomy/_Texts/secondary/Allen%2A/Quadrans%2A.html), [Rangifer](https://ase.exopla.net/index.php/Rangifer)',
 '',
 '## Use the catalog',
 '',
 'The [identity catalog](../dev/catalog/identities.json) contains the paths in `path`, `dark` and `illustration` relative to the Comet directory. The fields `description` and `description_de` describe the panorama in English and German.',
 '',
 'To edit a pair or rebuild this index, follow the [art direction guide](Comet-Designguide.md#celestial-pairs).',
 ''
]
output('dev/catalog/identities.json',JSON.stringify(entries,null,2)+'\n')
output('docs/IDENTITIES.md',intro.join('\n'))
console.log(entries.length+' celestial identities '+(process.argv.includes('--check')?'verified':'written'))

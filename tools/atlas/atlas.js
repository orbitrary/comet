const $=id=>document.getElementById(id)
const db=JSON.parse($('atlas-data').textContent)
const labels={hero:'Panoramen',illustrations:'Illustrationen',states:'Leere Ansichten',icons:'Symbole',identities:'Himmelsnamen',poses:'Posen',profiles:'Profile',brand:'Logos'}
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const keyName=id=>({sternatlas:'Sternenatlas'}[id]||id.charAt(0).toUpperCase()+id.slice(1))
const icon=id=>svg(db.aurora.icons.find(x=>x.id===id).path)
const title=o=>o.title_de||o.title||o.id,category=o=>o.category_de||o.category||''
const mode=matchMedia('(prefers-color-scheme: dark)')
const params=new URLSearchParams(location.hash.slice(1))
let theme=params.get('theme')==='comet'?'comet':'aurora',tab=params.get('tab')||'hero',color=theme,dark=mode.matches,motion=false,limit=24,rows,pos,activePath
function applyPalette(root) {
  for (const [key, value] of Object.entries(db.palette[color][dark ? 'dark' : 'light'])) {
    root.style.setProperty('--' + key, value)
  }
}

function standalone(source) {
  const root = new DOMParser().parseFromString(source, 'image/svg+xml').documentElement
  if (root.localName !== 'svg') throw Error('Invalid SVG')
  applyPalette(root)
  root.style.color = 'var(--orb-text-primary)'
  if (motion && root.querySelector('[data-orb-hero]')) root.classList.add('hero-motion')
  return root
}
function sourceFor(uri) {
  const source = db.images[theme][uri] ?? db.images.aurora[uri]
  if (!source) throw Error('Missing artwork ' + uri)
  return source
}
function svg(uri) {
  const source = sourceFor(uri)
  if (!/\sid\s*=/.test(source)) return source
  // Give drawings with local IDs their own document in both the grid and the dialog.
  const root = standalone(source)
  const url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(root.outerHTML)
  return '<img src="' + url + '" alt="' + esc(root.getAttribute('aria-label')) + '">'
}
function paint(){
 const d=document.documentElement
 applyPalette(d)
 d.style.colorScheme=dark?'dark':'light'
 d.classList.toggle('dark',dark);d.classList.toggle('hero-motion',motion)
 $('mode').innerHTML=icon(dark?'sun':'moon')+'<span class="mode-label">'+(dark?'Hell':'Dunkel')+'</span>'
 $('mode').setAttribute('aria-label',dark?'Helle Ansicht':'Dunkle Ansicht')
 $('motion').innerHTML=icon(motion?'pause':'play')+(motion?'Anhalten':'Animieren')
 $('motion').setAttribute('aria-pressed',String(motion))
 $('motion').hidden=!['hero','identities','poses','states'].includes(tab)||tab==='states'&&theme==='aurora'
 $('word').innerHTML=svg(db[theme].brand.find(item => item.id === 'wordmark').path)
 $('searchico').innerHTML=icon('search')
}
function swap(reset=true){
 if(!Object.keys(labels).includes(tab)||!db[theme][tab])tab='hero'
 for(let b of $('families').children)b.setAttribute('aria-pressed',String(theme===b.value))
 $('tabs').innerHTML=Object.entries(labels).filter(([id])=>db[theme][id]).map(([id,l])=>'<button value="'+id+'" aria-pressed="'+(id===tab)+'">'+l+' <small>'+db[theme][id].length+'</small></button>').join('')
 $('tabs').querySelector('[aria-pressed="true"]').scrollIntoView?.({block:'nearest',inline:'nearest'})
 $('color').innerHTML=[theme,...Object.keys(db.palette).filter(k=>k!==theme&&(theme==='comet'||k!=='comet'))].map(k=>'<option value="'+k+'">'+keyName(k)+'</option>').join('')
 $('color').value=color
 $('color').parentElement.hidden=['profiles','poses'].includes(tab)
 let cats=[...new Set(db[theme][tab].map(category))].filter(Boolean)
 $('cat').innerHTML='<option value="">Alle Bereiche</option>'+cats.map(k=>'<option>'+esc(k)+'</option>').join('')
 $('cat').hidden=cats.length<2
 if(reset)$('q').value=''
 $('shelf').className=tab
 paint();filter()
}
function dataPaths(o){
 let paths=[o.dark&&dark?o.dark:o.path]
 if(o.illustration)paths.push(o.illustration)
 if(o.comet)paths.push(motion?o.comet:o.static)
 if(tab==='poses'&&!motion)paths[0]=o.static
 return paths
}
function filter(){
 let q=$('q').value.trim().toLowerCase().split(/\s+/)
 rows=db[theme][tab].filter(o=>(!$('cat').value||category(o)===$('cat').value)&&q.every(k=>Object.values(o).join(' ').toLowerCase().includes(k)))
 limit=tab==='icons'?84:24
 draw()
}
function neutral(item){
 return tab!=='brand'?'':item.id.includes('white')||item.id.endsWith('-dark')?'background:#10182f':item.id.includes('black')?'background:#fbfaf7':''
}
function draw(){
 let small=tab==='icons'
 $('shelf').innerHTML=rows.slice(0,limit).map((o,i)=>{
 let pic='<div class="art '+(['poses','illustrations'].includes(tab)?'visible':'')+'" style="'+neutral(o)+'">'+dataPaths(o).map(svg).join('')+'</div>'
 let line='<div class="caption"><span class="title">'+esc(title(o))+'</span>'+(!small&&category(o)?'<small>'+esc(category(o))+'</small>':'')+(!small?'<span class="link">↗</span>':'')+'</div>'
 let sub=o.description_de||o.body_de
 return '<button class="tile" data-id="'+i+'">'+pic+line+(sub?'<span class="copy">'+esc(sub)+'</span>':'')+'</button>'
 }).join('')||'<p class="message">Kein Treffer. Probiere einen anderen Begriff oder Bereich.</p>'
 $('next').hidden=rows.length<=limit
 $('status').textContent=Math.min(limit,rows.length)+' von '+rows.length+' · '+labels[tab]
}
function focusTile(i){
 pos=(i+rows.length)%rows.length
 let o=rows[pos],paths=dataPaths(o)
 activePath=paths[0]
 $('dtitle').textContent=title(o)
 $('desc').textContent=o.description_de||o.body_de||o.alt_de||''
 $('canvas').style.cssText=neutral(o)
 const only=['icons','illustrations','brand','poses','profiles'].includes(tab)
 $('canvas').innerHTML=paths.map((path,j)=>{
 let tag=tab==='states'?(j?'Comet':'Illustration'):(j?'Illustration':'Panorama')
 if(paths.length>1&&tab==='states')return '<button class="twin" data-uri="'+esc(path)+'">'+svg(path)+tag+'</button>'
 return '<div class="'+(only?'single':'')+(tab==='profiles'||j?' sample':'')+(tab==='icons'?' mini':'')+'">'+svg(path)+'</div>'
 }).join('')
 let alternatives=paths.slice()
 if(o.static&&!alternatives.includes(o.static))alternatives.push(o.static)
 if(o.comet&&!alternatives.includes(o.comet))alternatives.push(o.comet)
 if(tab==='poses'&&!alternatives.includes(o.path))alternatives.push(o.path)
 if(alternatives.length>1)$('canvas').innerHTML+='<div class="row">'+alternatives.map(path=>'<button data-uri="'+esc(path)+'" class="chip">'+(path===o.static?'Comet · statisch':path===o.comet||tab==='poses'?'Comet · animiert':path===o.illustration||tab==='states'?'Illustration':'Panorama')+'</button>').join('')+'</div>'
 $('twig').hidden=tab==='profiles'||tab==='brand'&&!['mark','wordmark'].includes(o.id)
 selectPath(activePath)
 if(!$('detail').open)$('detail').showModal()
 $('detail').scrollTop=0
}
function selectPath(uri){
 activePath=uri
 $('ref').textContent=uri
 $('canvas').querySelectorAll('[data-uri]').forEach(b=>b.style.fontWeight=uri===b.dataset.uri?'950':'500')
}
function snippet(o){
 let set=tab==='identities'?(activePath===o.illustration?'illustrations':'hero'):tab
 if(theme==='aurora'&&Object.hasOwn(db.images.comet,activePath))set='aurora:'+set
 let mode=activePath===o.dark?'dark':activePath===o.static?'static':activePath===o.comet?'comet':''
 return "{{ orb_svg('"+set+"', '"+o.id+"'"+(mode?", '"+mode+"'":"")+")|raw }}"
}
async function copy(b,text){
 let old=b.innerText
 try{await navigator.clipboard.writeText(text);b.textContent='Kopiert'}catch{
  let el=document.createElement('textarea');$('detail').append(el);el.value=text;el.select()
  try{if(!document.execCommand('copy'))throw Error();b.textContent='Kopiert'}catch{prompt('Zum Kopieren',text)}
  el.remove()
 }
 setTimeout(()=>b.textContent=old,1500)
}
$('save').onclick=()=>{
 const file=standalone(sourceFor(activePath)).outerHTML
 let url=URL.createObjectURL(new Blob([file],{type:'image/svg+xml;charset=utf-8'}))
 let a=document.createElement('a');a.href=url;a.download=theme+'-'+activePath.split('/').pop();a.click();setTimeout(()=>URL.revokeObjectURL(url),4000)
}
$('copy').onclick=()=>copy($('copy'),rows[pos].id)
$('twig').onclick=()=>copy($('twig'),snippet(rows[pos]))
$('prev').onclick=()=>focusTile(pos-1);$('forward').onclick=()=>focusTile(pos+1)
$('detail').onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key))focusTile(pos+(e.key==='ArrowLeft'?-1:1))}
$('shelf').onclick=e=>{let b=e.target.closest('button[data-id]');if(b)focusTile(+b.dataset.id)}
$('canvas').onclick=e=>{let b=e.target.closest('[data-uri]');if(b)selectPath(b.dataset.uri)}
$('close').onclick=()=>$('detail').close()
$('detail').onclose=()=>$('canvas').replaceChildren()
$('families').onclick=e=>{let b=e.target.closest('button');if(b){theme=color=b.value;swap()}}
$('tabs').onclick=e=>{let b=e.target.closest('button');if(b){tab=b.value;swap()}}
$('mode').onclick=()=>{dark=!dark;paint();draw()}
$('motion').onclick=()=>{motion=!motion;paint();draw()}
$('color').onchange=()=>{color=$('color').value;paint();draw()}
$('q').oninput=filter;$('cat').onchange=filter
$('next').onclick=()=>{limit+=tab==='icons'?84:24;draw()}
swap()

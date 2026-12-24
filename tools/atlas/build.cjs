'use strict'

const fs = require('node:fs')
const path = require('node:path')

const root = path.resolve(__dirname, '../../..')
const destination = path.resolve(process.argv[2] || 'Aurora-Comet-Atlas.html')
const read = file => fs.readFileSync(file, 'utf8')
const data = {aurora: {}, comet: {}, images: {aurora: {}, comet: {}}, palette: {}}
const brandTitles = {
  wordmark: 'Wortmarke',
  mark: 'Bildmarke',
  app: 'App-Icon',
  maskable: 'Maskierbares Icon',
  'wordmark-dark': 'Wortmarke · Nacht',
  'mark-dark': 'Bildmarke · Nacht',
  'wordmark-white': 'Wortmarke · Weiß',
  'wordmark-black': 'Wortmarke · Schwarz'
}
const profileTitles = {
  '1-versteck': 'Versteck',
  '2-nachtwache': 'Nachtwache',
  '3-kopfueber': 'Kopfüber',
  '4-durchblick': 'Durchblick'
}

function store(theme, url) {
  // The same relative path can identify distinct parent and child drawings.
  data.images[theme][url] ??= read(path.join(root, theme, url))
}

function collect(theme) {
  const index = data[theme]
  for (const set of ['hero', 'illustrations', 'icons', 'states', 'poses', 'identities', 'colors']) {
    const file = path.join(root, theme, 'catalog', set + '.json')
    if (!fs.existsSync(file)) continue
    const rows = JSON.parse(read(file))
    if (set === 'colors') {
      Object.assign(data.palette, rows)
      continue
    }
    for (const item of rows) {
      for (const key of ['path', 'dark', 'comet', 'illustration', 'static']) {
        if (item[key]) store(theme, item[key])
      }
    }
    index[set] = rows
  }
  const folder = theme === 'comet' ? 'comet/assets/brand/orbitrary/' : 'aurora/assets/brand/'
  index.brand = Object.entries(brandTitles).map(([id, title]) => {
    const url = folder + id + '.svg'
    data.images[theme][url] = read(path.join(root, url))
    return {id, title, path: url}
  })
}

function profiles() {
  const folder = path.join(root, 'comet/assets/profiles')
  return fs.readdirSync(folder).filter(file => file.endsWith('.svg')).sort().map(file => {
    const id = path.basename(file, '.svg')
    const url = 'assets/profiles/' + file
    const title = Object.hasOwn(profileTitles, id) ? profileTitles[id] : id
    store('comet', url)
    return {title, id, path: url}
  })
}

function font(name, slug) {
  const file = path.join(root, 'aurora/assets/fonts', name, slug + '-latin-wght-normal.woff2')
  const src = fs.readFileSync(file).toString('base64')
  return '@font-face{font-family:' + name + ';font-weight:300 900;font-display:swap;src:url(data:font/woff2;base64,' + src + ') format("woff2")}'
}

collect('aurora')
collect('comet')
data.comet.icons = data.aurora.icons
data.comet.profiles = profiles()

const fonts = font('NunitoSans', 'nunito-sans') + font('SpaceGrotesk', 'space-grotesk')
const html = read(path.join(__dirname, 'index.html'))
  .replace('/*STYLES*/', () => fonts + read(path.join(__dirname, 'atlas.css')))
  .replace('/*CODE*/', () => read(path.join(__dirname, 'atlas.js')))
  .replace('/*DATA*/', () => JSON.stringify(data).replaceAll('<', '\\u003c'))
fs.writeFileSync(destination, html)
const count = Object.values(data.images).reduce((sum, images) => sum + Object.keys(images).length, 0)
console.log(count, 'sources', html.length, 'characters')

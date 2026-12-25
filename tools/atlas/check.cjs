'use strict'

// Exercise the generated self-contained atlas without installing a browser or shipping test dependencies.
const assert = require('node:assert/strict')
const {execFileSync} = require('node:child_process')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const vm = require('node:vm')

const root = path.resolve(__dirname, '../../..')
const id = 'flight-space-elevator'
const file = 'assets/illustrations/flight/space-elevator.svg'

function build() {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'comet-atlas-'))
  try {
    const output = path.join(temp, 'atlas.html')
    execFileSync(process.execPath, [path.join(__dirname, 'build.cjs'), output])
    const html = fs.readFileSync(output, 'utf8')
    return {
      data: html.match(/<script type="application\/json" id="atlas-data">([^<]+)<\/script>/)[1],
      code: html.match(/<script>([\s\S]+?)<\/script>/)[1]
    }
  } finally {
    fs.rmSync(temp, {recursive: true, force: true})
  }
}

// Supply just the UI surfaces used by the grid, detail dialog and export buttons.
// Leave SVG bytes unchanged so a wrong source cannot be hidden by palette overrides.
function openAtlas({data, code}) {
  const element = () => ({
    value: '', children: [], parentElement: {}, style: {setProperty() {}}, classList: {toggle() {}},
    querySelector: element, querySelectorAll: () => [], setAttribute() {}, showModal() {}, click() {}
  })
  const nodes = {'atlas-data': {textContent: data}}
  const downloaded = element()
  const document = {
    documentElement: element(), createElement: () => downloaded,
    getElementById: name => nodes[name] ??= element()
  }
  class DOMParser {
    parseFromString(source) {
      return {documentElement: {...element(), localName: 'svg', outerHTML: source, getAttribute: () => ''}}
    }
  }
  const context = {
    document, DOMParser, location: {hash: '#tab=illustrations'}, matchMedia: () => ({matches: false}),
    URLSearchParams, Blob, URL: {createObjectURL: blob => blob}, setTimeout() {},
    navigator: {clipboard: {writeText: text => { downloaded.twig = text }}}
  }
  vm.runInNewContext(code, context)
  return {nodes, downloaded}
}

async function check() {
  const {nodes, downloaded} = openAtlas(build())
  const sources = new Set()
  for (const owner of ['aurora', 'comet', 'aurora']) {
    nodes.families.onclick({target: {closest: () => ({value: owner})}})
    nodes.q.value = id
    nodes.q.oninput()
    const source = fs.readFileSync(path.join(root, owner, file), 'utf8')
    sources.add(source)
    assert(nodes.shelf.innerHTML.includes(source), owner + ' grid has the wrong drawing')
    nodes.shelf.onclick({target: {closest: () => ({dataset: {id: '0'}})}})
    assert(nodes.canvas.innerHTML.includes(source), owner + ' dialog has the wrong drawing')
    assert.equal(nodes.ref.textContent, file)
    nodes.save.onclick()
    assert.equal(downloaded.download, owner + '-space-elevator.svg')
    assert.equal(await downloaded.href.text(), source, owner + ' download has the wrong drawing')
    await nodes.twig.onclick()
    const set = owner === 'aurora' ? 'aurora:illustrations' : 'illustrations'
    assert.equal(downloaded.twig, "{{ orb_svg('" + set + "', '" + id + "')|raw }}")
  }
  assert.equal(sources.size, 2, 'The fixture needs two distinct drawings at the same path')
  console.log('Atlas source, grid, dialog, download and Twig checks passed for ' + id)
}

check().catch(error => {
  console.error(error)
  process.exitCode = 1
})

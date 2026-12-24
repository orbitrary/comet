'use strict'
const studio=require('../identities/studio.cjs')
const names=require('../identities/outer.cjs')
const glyphs=require('./outer.cjs')

for (const {id} of names) {
  if (!Array.isArray(glyphs[id])) throw Error('Missing celestial illustration: '+id)
}
if (Object.keys(glyphs).length!==names.length) throw Error('Check celestial names against illustrations')
module.exports=['Celestial names','Himmelsnamen',[
  ...studio.map(({id,title,track,glyph})=>[id,title,title,track,glyph]),
  ...names.map(({id,title})=>[id,title,title,...glyphs[id]])
]]

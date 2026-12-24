'use strict'

const fs = require('node:fs')
const path = require('node:path')

// Both state scenes and poses can appear multiple times on one page.
// Reject fixed IDs and require an accessible name in the standalone file.
module.exports = function output(file, source) {
  const target = path.resolve(__dirname, '..', file)
  if (file.endsWith('.svg') && (/\b(undefined|NaN|null)\b|<script\b|\bid="/.test(source) || !source.includes('aria-label='))) {
    throw Error('Invalid SVG: ' + file)
  }
  if (fs.existsSync(target) && fs.readFileSync(target, 'utf8') === source) return file
  if (process.argv.includes('--check')) throw Error('Missing or outdated file: ' + file)
  fs.mkdirSync(path.dirname(target), {recursive: true})
  fs.writeFileSync(target, source)
  return file
}

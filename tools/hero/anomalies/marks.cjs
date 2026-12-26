'use strict'

const brush = require('../brush.cjs')
const {P} = brush
const {orbit, arc, ticks} = require('../plates/motifs.cjs')
const fmt = x => Math.round(x * 100) / 100
const fade = (opacity, body) => '<g opacity="'+opacity+'">'+body+'</g>'
const ring = (ink,x,y,rx,ry,angle=0,width=1,dash=0) => orbit(null,ink,x,y,rx,ry,angle,width,dash)

function polyline(fn,steps=40,first='M'){
  return Array.from({length:steps+1},(_,i)=>(i?'L':first)+fn(i/steps).map(fmt).join(' ')).join('')
}

// Front and back edges are sampled in opposite directions to form a closed ribbon.
function ribbon(ink,edge,opposite,steps=32) {
  return P(ink,polyline(edge,steps)+polyline(t=>opposite(1-t),steps,'L')+'Z')
}

module.exports = {...brush, fade, fmt, ring, arc, ticks, polyline, ribbon}

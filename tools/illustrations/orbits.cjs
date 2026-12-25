// Each orbit combines a solid line and a short dotted trail.
// The blue satellite sits at the end of the trail. Coordinates refer
// to the finished 320 × 200 drawing.
'use strict'
const {l,dot,star,g,tr,transform,layer,esc,A,I,S}=require('./primitives.cjs')
const paths=[
 // Line, waypoint, star, dust, trail and satellite
 ['M160 100C50 78 11 158 85 155C156 152 288 77 259 54',[85,155],[67,61],[249,138],'M254 51Q244 46 226 48',[226,48]],
 ['M160 100C43 113 8 73 70 65C133 57 267 105 273 132',[70,65],[88,145],[252,59],'M273 138Q272 155 230 150',[230,150]],
 ['M160 100Q103 70 78 82C-5 122 73 156 168 124Q231 104 253 78',[78,82],[64,39],[254,145],'M253 78Q272 56 251 43',[251,43]],
 ['M160 100C-2 2 38 139 143 133C185 131 249 119 269 86',[104,130],[79,158],[231,50],'M269 86Q279 67 268 53',[268,53]],
 ['M160 100C106 84 54 115 45 136C33 164 112 149 161 122Q207 97 229 76',[45,136],[83,62],[243,119],'M229 76C274 25 218 30 242 61Q259 79 277 42',[277,42]],
 ['M160 100C73 148 23 119 63 87C101 55 229 38 270 85',[63,87],[76,154],[226,161],'M270 85Q285 105 255 125',[255,125]],
 ['M160 100C80 130 34 107 49 81Q59 63 89 65Q117 66 160 85T243 128',[89,65],[80,154],[233,55],'M243 128Q284 137 277 110',[277,110]],
 ['M160 100C45 152 50 177 103 154C164 127 202 58 253 51',[103,154],[55,95],[247,133],'M253 51Q280 49 258 78',[258,78]],
 ['M53 109C27 71 106 54 169 78C220 97 265 134 245 151',[99,66],[66,148],[255,72],'M245 151Q237 157 218 154',[218,154],true],
 ['M160 100C40 22 22 58 76 98C114 126 197 154 244 147',[76,98],[77,143],[242,50],'M244 147Q271 144 267 122',[267,122]],
 ['M160 100C71 147 16 136 50 99C81 66 222 30 267 72',[50,99],[63,48],[240,152],'M267 72Q286 93 258 109',[258,109]],
 ['M49 150C67 140 70 105 109 88Q153 68 199 81Q253 96 272 73',[49,150],[74,54],[244,137],'M272 73Q282 58 262 45',[262,45],true]
]
function orbitLayers({title,track,shape,rotation=0,zoom=1,placement={}}){
  const [base,mark,spark,dust,tail,orbiter,cap]=paths[track%paths.length]
  // A wide or open glyph may need more clearance. Keep the trail and markers.
  const {x=160,y=100,path=base}=placement
  const start=typeof path==='string' && path.match(/^M(\d+) (\d+)/)
  if (!Number.isFinite(x)||!Number.isFinite(y)||!start) throw Error('Invalid placement: '+title)
  const orient=s=>track>=paths.length?transform('translate(320 0) scale(-1 1)',s):s
  const sky=l(path,2.1,I)+dot(...mark,4,I)+star(...spark,8,I)+dot(...dust,2.4,S)+(cap?dot(...start.slice(1),2.6,I):'')
  const core=tr(x,y,g(rotation,tr(-60,-60,shape),0,0),zoom)
  const point=l(tail,2.3,S,'.6 7')+dot(...orbiter,10.5,A)
  return layer('bahn',orient(sky))+layer('zeichen',core)+layer('satellit',orient(point))
}

function draw(drawing){
  const {title,track,shape}=drawing
  const layers=track==='custom' ? shape : orbitLayers(drawing)
  return '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200" role="img" aria-label="'+esc(title)+'">\n'+layers+'</svg>\n'
}
module.exports={draw}


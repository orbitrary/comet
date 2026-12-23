// Einheitliches 320×200-Raster. Alle Bilder funktionieren auch außerhalb des Themes.
const fs=require('node:fs'),path=require('node:path')
const T='#101D33',S='#495974',R='#F33E2E',A='#1559E9',W='#FFFEFA'
const variables={[T]:'text-primary',[S]:'text-secondary',[R]:'primary',[A]:'accent',[W]:'background-primary'}
const bind=svg=>svg.replace(/(stroke|fill)="(#[\da-fA-F]{6})"/g,(pair,key,hex)=>{
 const name=variables[hex]
 if(!name)throw Error('Unbekannte Farbe '+hex)
 return pair+' style="'+key+':var(--orb-'+name+',var(--color-'+name+','+hex+'))"'
})
const shape=(d,fill=R)=>'<path fill="'+fill+'" fill-rule="evenodd" d="'+d+'"/>'
const line=(d,stroke=W,width=5,extra='')=>'<path fill="none" stroke="'+stroke+'" stroke-width="'+width+'" d="'+d+'" '+extra+'/>'
const dot=(cx,cy,r,fill=R)=>'<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="'+fill+'"/>'
const rect=(x,y,w,h,r=6,fill=R)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'"/>'
const place=(x,y,angle,obj)=>'<g transform="translate('+x+' '+y+') rotate('+angle+')">'+obj+'</g>'
const star=(x,y)=>place(x,y,0,shape('M0-8Q1-1 8 0Q1 1 0 8Q-1 1-8 0Q-1-1 0-8Z',T))
const planet=dot(160,101,46)+line('M115 113C90 126 80 145 95 145C122 146 218 96 227 74C232 62 224 61 207 64',A,6)+line('M119 140Q154 130 200 95',W,6)
const arrow=(up=true)=>place(160,100,up?0:180,line('M-25-10L0-35L25-10M0-33V27',W,8))
const icons={
 loading:planet+dot(146,90,6,W)+dot(161,90,6,W)+dot(176,90,6,W),
 upload:shape('M127 139A32 32 0 0 1 120 76A43 43 0 0 1 201 78A31 31 0 0 1 195 139Z')+arrow()+line('M145 149H175',R,4),
 files:shape('M99 79V66Q99 54 112 54H140L155 69H206Q217 69 217 79Z')+shape('M94 141L108 92Q110 85 120 85H222Q230 85 228 94L214 141Q212 149 202 149H102Q92 149 94 141Z')+line('M123 105H153',W,6),
 messages:place(160,101,-9,rect(-61,-44,122,88,11)+line('M-57-33L-7 6Q0 11 7 6L57-33M-56 33L-18-1M56 33L18-1',W,5)+dot(0,5,13,W)+dot(0,5,8,A)),
 notifications:shape('M150 59V54a10 10 0 1 1 20 0V59Q193 66 193 97Q194 113 206 124Q211 131 203 134H117Q109 131 114 124Q126 113 127 95Q127 65 150 59ZM145 140H175a15 14 0 0 1-30 0Z')+line('M137 98Q137 76 154 71',W,5)+line('M119 65Q109 72 109 88M201 65Q211 73 211 88',A,4),
 'server-error':[52,86,120].map((y,i)=>rect(109,y,102,28,8)+dot(125,y+14,4,W)+line('M140 '+(y+14)+'h24',W,4)).join('')+dot(201,129,24,W)+dot(201,129,20,A)+line('M201 118V131',W,5)+dot(201,140,2.7,W),
 timeout:place(160,100,10,rect(-44,-54,88,11,5)+rect(-44,43,88,11,5)+shape('M-34-41H34Q34-12 8 0Q34 12 34 41H-34Q-34 12-8 0Q-34-12-34-41Z')+shape('M-26-33H26Q24-16 0-3Q-24-16-26-33ZM-25 34Q-23 13 0 4Q23 13 25 34ZM-20-25H20Q16-18 0-9Q-16-18-20-25ZM-17 31Q0 16 17 31Z',W)+line('M0-6V7',W,3)+dot(0,13,2.5,W)),
 'sign-in':place(160,100,-36,shape('M-5-13H60L70-3L54 13H40L33 6L25 13H-5A35 35 0 1 1-5-13Z')+dot(-36,0,11,W)+line('M7-5H53',W,4)),
 drafts:rect(115,45,79,110,8)+line('M130 67H175M130 82H159M130 137H150',W,5)+place(191,103,34,shape('M-16-40Q-16-51 0-51Q16-51 16-40V35L0 57L-16 35Z',W)+shape('M-12-40Q-12-47 0-47Q12-47 12-40V-30H-12ZM-12-25H12V29H-12ZM-11 34H11L0 49Z',A)+line('M-5-20V22',W,3)),
 calendar:rect(106,57,108,94,12)+line('M107 86H213',W,5)+[133,187].map(x=>line('M'+x+' 57V69',W,13)+line('M'+x+' 47V68',R,7)).join('')+[105,128].map(y=>[131,160,189].map(x=>x===160&&y===128?dot(x,y,10,W)+dot(x,y,6,A):rect(x-6,y-5,12,10,2,W)).join('')).join(''),
 update:line('M113 101A47 47 0 0 1 197 72M207 99A47 47 0 0 1 123 128',R,14)+shape('M205 86L171 78L204 49ZM115 114L149 122L116 151Z')+dot(160,100,10,A),
 comments:shape('M120 59H200Q218 59 218 77V114Q218 132 200 132H157L127 153V132H120Q102 132 102 114V77Q102 59 120 59Z')+[134,160,186].map(x=>dot(x,96,7,W)).join(''),
 download:shape('M118 153Q109 153 109 144V56Q109 47 118 47H168V79Q168 87 176 87H211V144Q211 153 202 153Z')+shape('M174 47V77Q174 81 179 81H210Z')+arrow(false),
 trash:place(160,104,4,shape('M-39-22H39L33 37Q32 47 20 47H-20Q-32 47-33 37ZM-46-27V-37H46V-27Z')+line('M-15-39V-47Q-15-51-10-51H10Q15-51 15-46V-39',R,7)+line('M-17-10L-14 32M0-10V32M17-10L14 32',W,5))
}
const orbits={
 loading:['M206 48Q259 31 246 58M174 146C126 172 64 174 60 152Q56 142 67 135','M199 136Q257 150 275 101',275,101,70,72,244,154,60,152],
 upload:['M118 59C82 68 21 117 50 146Q64 160 90 159Q116 158 130 151M195 53Q227 41 249 54','M226 112C269 118 226 71 253 77Q268 83 274 48',274,48,70,63,234,155,90,159],
 files:['M114 72C77 77 19 113 47 143Q56 151 72 151Q85 151 95 148M148 58C209 14 279 34 251 69','M222 128Q249 125 270 85',270,85,58,51,249,157,72,151],
 messages:['M108 101C43 126 32 156 82 155C147 154 235 99 256 73Q273 54 261 41','M211 147C234 170 243 145 236 138C226 124 211 153 274 123',274,123,88,47,181,173,82,155],
 notifications:['M122 91Q78 105 59 130C13 191 152 156 193 142M203 53Q248 31 256 56','M213 130C239 112 266 102 271 68',271,68,71,55,248,142,59,130],
 'server-error':['M116 71C78 81 24 118 53 141C72 156 101 151 133 145M181 54C225 19 270 43 249 77','M227 124Q260 89 276 134',276,134,68,62,179,164,53,141],
 timeout:['M132 62C68 73 19 121 58 140Q82 152 128 138M198 58C239 32 277 42 261 74','M201 132Q245 112 272 154',272,154,71,55,240,92,58,140],
 'sign-in':['M121 71C51 90 25 139 66 150Q85 154 103 145M163 57Q188 38 205 38','M185 117C194 138 227 131 226 115C225 97 202 103 221 118Q259 138 268 83',268,83,71,58,241,153,66,150],
 drafts:['M133 77Q80 102 60 130C36 165 91 161 108 148M182 65C243 27 275 40 251 77','M201 132Q248 88 269 116',269,116,69,55,232,153,60,130],
 calendar:['M111 83C45 103 22 149 76 147Q105 146 124 136M191 62Q249 27 261 63','M221 137C244 125 281 106 263 89C247 74 245 133 276 137',276,137,69,61,243,156,76,147],
 update:['M125 54C77 72 22 114 54 143Q67 155 108 143M205 50C256 12 282 60 249 80','M213 121Q245 97 270 115',270,115,58,51,238,156,54,143],
 comments:['M129 75C76 82 26 132 55 145Q75 155 116 143M173 76C213 45 284 24 254 73','M213 138Q271 168 273 96',273,96,80,54,186,159,55,145],
 download:['M111 86C46 106 27 154 73 153Q93 153 120 141M194 55Q226 38 249 48','M218 122C253 107 280 78 257 75C235 72 246 109 274 106',274,106,65,58,248,154,73,153],
 trash:['M136 81C59 85 6 148 83 141Q101 140 119 133M198 58Q244 30 264 64','M206 113Q261 83 269 137',269,137,79,51,222,154,83,141]
}
Object.assign(icons,require("./marks.cjs")({R,A,T,W,shape,line,dot,rect,place}))
const cycles=Object.values(orbits)
Object.keys(icons).forEach((key,i)=>{orbits[key]??=cycles[(i*3+1)%cycles.length]})
function draw({id,title},i){
 const file=path.join(__dirname,'base',id+'.svg')
 if(fs.existsSync(file))return fs.readFileSync(file,'utf8').replace(/aria-label="[^"]+"/,'aria-label="'+title+'"')
 const sign=icons[id]
 if(!sign)throw Error('Fehlendes Zeichen für '+id)
 const [back,front,x,y,sx,sy,qx,qy,bx,by]=orbits[id]
 return bind('<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="'+title+'">\n'+
  '<g data-layer="bahn">'+line(back,T,2.1)+dot(bx,by,4,T)+star(sx,sy)+dot(qx,qy,2.4,S)+'</g>\n'+
  '<g data-layer="zeichen">'+sign+'</g>\n'+
  '<g data-layer="satellit">'+line(front,S,2.3,'stroke-dasharray=".6 7"')+dot(x,y,10.5,A)+'</g>\n</svg>\n')
}
module.exports={draw}


/* Bahnlinien | 1200 x 440. Die lokalen Koordinaten beginnen im Motivzentrum. */
const round=x=>Math.round(x*100)/100
const pt=(x,y)=>round(x)+' '+round(y)
const C=(x,y,r,f)=>'<circle cx="'+round(x)+'" cy="'+round(y)+'" r="'+round(r)+'" fill="'+f+'"/>'
const P=(d,f)=>'<path d="'+d+'" fill="'+f+'"/>'
const L=(d,f,w=1.7,dash='')=>'<path d="'+d+'" fill="none" stroke="'+f+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>'
const T=(s,x,y,rot=0,k=1)=>'<g transform="translate('+pt(x,y)+') rotate('+rot+') scale('+k+')">'+s+'</g>'
const E=(x,y,a,b,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+c+'"/>'
const group=(name,s)=>'<g data-layer="'+name+'">\n'+s+'\n</g>\n'
const range=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const star=(x,y,size,c)=>T(P('M0 -1Q.12 -.13 1 0Q.12 .13 0 1Q-.12 .13 -1 0Q-.12 -.13 0 -1Z',c),x,y,0,size)
const rad=Math.PI/180
const pos=(a,b,t)=>[a*Math.cos(t*rad),b*Math.sin(t*rad)]
const orb=(a,b,rotate,c,w=1.55,dots=[],dash='',x=0,y=0)=>T('<ellipse rx="'+a+'" ry="'+b+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"'+(dash?' stroke-dasharray="'+dash+'" stroke-linecap="round"':'')+'/>'+dots.map(([t,r,fill])=>C(...pos(a,b,t),r,fill||c)).join(''),x,y,rotate)
const keys=['relais','pass','archiv','start','leuchtfeuer','hafen','gezeiten','eis','garten','ring','sturm','dunkelstern']
function draw(key,dark=false){
 const sky=dark?'#101D33':'#FFF9EF',n=dark?'#FFF9EF':'#101D33',h=dark?'#97A9C6':'#64768C'
 const b=dark?'#76B8FF':'#1559E9',r=dark?'#FF5041':'#F33E2E',teal=dark?'#61DFC9':'#049489',violet=dark?'#C3A4FF':'#794DD7'
 const bead=(x,y,size=10,col=n)=>C(x,y,size+1,col)+C(x,y,size-1,sky)+C(x,y,size*.3,col)
 const sun=(x,y,size,col=r)=>C(x,y,size+3,sky)+C(x,y,size,col)
 const dotted='0.5 7.5'
 const sprinkles=a=>a.map(([x,y,z,c])=>z>4?star(x,y,z,c||n):C(x,y,z,c||n)).join('')
 let back='',core='',front='',skybits='',cx=898,cy=220
 if(key==='relais'){
   back=orb(294,106,-26,n,1.9,[[291,5],[131,5],[239,3]])+orb(283,147,19,h,1.1,[[8,5],[227,4]],dotted)
   core=sun(-36,4,125)+T([29,60,91,135].map((u,i)=>P('M'+pt(u*.53,-u*.8)+'C'+pt(u*1.14,-u*.48)+' '+pt(u*1.14,u*.48)+' '+pt(u*.53,u*.8)+'C'+pt(u*1.01,u*.41)+' '+pt(u*1.01,-u*.41)+' '+pt(u*.53,-u*.8),i===3?r:sky)).join('')+C(0,0,6,sky),-16,3,-15)
   front=T(''+L('M-294 0A294 106 0 0 0 121 96.61',n,1.9)+bead(...pos(294,106,131),10)+sun(...pos(294,106,16),21,b),0,0,-26)
   skybits=sprinkles([[-229,-105,10,b],[-131,-166,2],[-269,33,2],[182,132,11],[43,-97,2],[71,183,2.4,r],[234,-25,2]])
 }else if(key==='pass'){
   back=orb(298,112,-30,n,1.7,[[272,5],[76,4],[207,5]])+orb(254,113,26,h,1.25,[[31,4],[196,4]],dotted)
   const left=[[-310,239],[-226,67],[126,16],[91,-109]],right=[[-163,239],[-161,67],[126,8],[98,-106]]
   function bez(cp,t){const p=1-t;return [0,1].map(j=>cp[0][j]*p*p*p+3*cp[1][j]*p*p*t+3*cp[2][j]*p*t*t+cp[3][j]*t*t*t)}
   const at=(t,s)=>{let l=bez(left,t),ri=bez(right,t);return pt(l[0]+s*(ri[0]-l[0]),l[1]+s*(ri[1]-l[1]))}
   const ribbon='M-310 239C-226 67 126 16 91 -109L98 -106C126 8 -161 67 -163 239Z'
   core=L('M91 -109C83 -147 43 -156 19 -111M98 -106C89 -151 40 -162 14 -113',r,2.3)+C(0,0,127,r)+P(ribbon,sky)+L('M-310 239C-226 67 126 16 91 -109M-163 239C-161 67 126 8 98 -106',r,2.3)
   front=range(16,i=>{let s=1-((16-i)/16)**1.50,t=1-((16-i-.7)/16)**1.50;return P('M'+at(s,.19)+'L'+at(s,.81)+'L'+at(t,.81)+'L'+at(t,.19)+'Z',i===4?b:r)})+T(sun(...pos(298,112,3),23,b)+bead(...pos(298,112,200),10),0,0,-30)
   skybits=sprinkles([[-202,-120,12,b],[-263,12,2],[-116,-150,2],[162,-146,2.5],[210,109,10],[120,158,3,r]])
 }else if(key==='archiv'){
   back=orb(283,96,-22,n,2,[[199,6],[311,6],[10,4]])+orb(294,111,-32,h,1.6,[[126,4]],dotted)
   core=range(3,i=>{let y=(i-1)*88,w=i===1?164:107,v=i===1?39:28;return E(0,y,w+3,v+3,sky)+E(0,y,w,v,r)})
   front=L('M0 -190V190',n,2)+bead(0,0,11)+C(0,190,5,n)+sun(0,-182,18,b)+C(0,88,5,sky)+C(0,-88,5,sky)
   skybits=sprinkles([[-232,-92,11],[-270,16,2],[-167,151,3],[88,155,2],[203,110,12,b],[243,67,2],[119,-150,3,r]])
 }else if(key==='start'){
   back=orb(273,115,5,h,1.35,[[4,4],[166,4]])+orb(271,144,-32,h,1,[[29,3],[209,4]],dotted)
   core=C(-8,8,121,r)
   front=T(L('M-356 0H366M-287 -18H-107M-222 19H-75',n,1.8)+L('M-123 0H123',sky,10)+L('M-122 -18H64M-113 19H41',sky,4.2)+bead(-204,0,8)+P('M103 -34L212 0L103 34L129 0Z',b)+P('M129 0L176 0L115 18Z',sky)+C(251,0,5,n),-8,8,-35)
   skybits=sprinkles([[-211,-81,10],[-156,9,2],[-167,142,2],[165,70,2],[211,127,11,r],[52,-150,3],[271,-35,7,b],[-88,-158,2.4]])
 }else if(key==='leuchtfeuer'){
   back=orb(263,102,31,n,1.5,[[318,5],[51,5],[117,4]])+orb(284,137,-26,h,1.38,[[292,3],[194,4]],dotted)
   core=sun(-20,6,125)+T(P('M0 0L208 -45V45Z',sky)+P('M0 0L216 -9V9Z',r)+L('M-245 0H0',n,1.5)+L('M-125 0H0',sky,4)+C(0,0,19,sky)+C(0,0,10,b)+L('M147 -41A153 153 0 0 1 147 41M175 -50A182 182 0 0 1 175 50',n,2),-20,6,-29)
   front=T(C(219,0,31,sky)+star(219,0,37,b)+bead(-245,0,9),-20,6,-29)
   skybits=sprinkles([[-231,-94,8,b],[-278,-26,2],[80,170,3],[189,88,2],[261,-41,2],[-120,-150,2],[-20,177,10]])
 }else if(key==='hafen'){
   back=orb(280,97,-13,h,1.2,[[32,4],[212,5]],dotted)+orb(229,161,22,n,1.6,[[77,5],[273,5],[32,4]])
   core=C(32,2,121,r)
   front=T([-1,0,1].map(i=>{
    let y=i*43,x=i===-1?-165:i===0?-79:-208
    return L('M-315 '+y+'H39',n,1.6)+L('M-110 '+y+'H39',sky,12)+C(39,y,10,sky)+C(39,y,4,n)+L('M'+x+' '+y+'h36',i===0?b:r,13)
   }).join('')+C(224,0,21,b)+L('M172 0H196M252 0H322',n,2),32,2,-23)
   skybits=sprinkles([[-216,-91,12],[-143,-146,2.5,b],[-265,32,2.3],[65,-146,3],[213,142,10,b],[274,55,2],[36,191,2.5,r]])
 }else if(key==='gezeiten'){
   back=orb(286,109,-26,n,1.7,[[303,4],[122,5],[204,5]])+orb(292,127,-17,h,1.1,[],dotted)
   core=sun(-39,-17,112)+sun(91,13,74,b)
   const tide='M-310 51C-186 146 -81 -26 33 33S219 98 323 -9'
   front=range(3,i=>T(L(tide,sky,9-i)+L(tide,n,1.7),0,i*17))+bead(-101,-16,8,sky)+C(-101,-16,4,n)
   skybits=sprinkles([[-184,-84,11,b],[-181,9,2],[59,-157,2],[219,-33,2],[220,130,12],[82,164,3,r],[-104,169,2]])
 }else if(key==='eis'){
   back=orb(283,105,-32,n,1.65,[[105,4],[311,5],[204,4]])+orb(275,106,24,h,1.33,[[76,4],[251,4]],dotted)
   core=C(49,-45,95,r)+P('M-127 69L-65 -79L29 -8L82 81L-41 142Z',sky)+P('M-127 69L-66 -74L-68 85Z',b)+P('M-59 -70L24 -6L-62 85Z',teal)+P('M-58 91L29 -3L76 78Z',b)+P('M-122 76L-68 92L-45 138Z',teal)+P('M-61 97L70 85L-39 141Z',n)
   front=T(L('M-312 0H-141M0 0H296',n,1.5)+L('M0 0H138',sky,4.3)+bead(-183,0,11)+sun(197,0,19,b),5,7,-32)
   skybits=sprinkles([[-248,22,10],[-145,-99,13,teal],[-43,-146,2],[242,38,3],[164,150,9],[51,178,3,b]])
 }else if(key==='garten'){
   back=orb(284,122,-30,h,1.3,[[197,5],[12,4]],dotted)+orb(285,91,19,n,1.3,[[188,5],[41,4]])
   core=range(6,i=>T(P('M0 0C-85 -53 -60 -136 0 -164C58 -120 61 -37 0 0Z',i===1?r:i===4?teal:sky)+L('M0 0C-85 -53 -60 -136 0 -164C58 -120 61 -37 0 0Z',i===1?r:i===4?teal:n,2)+L('M0 0Q-26 -97 0 -164',i===1||i===4?sky:n,1.75),0,0,i*60-11))
   front=sun(0,0,61)+T(sun(...pos(284,122,3),21,b),0,0,-30)
   skybits=sprinkles([[-228,75,12,teal],[-183,-88,9],[-78,-152,2],[64,-178,2],[211,119,2],[162,152,11,b],[-39,192,2]])
 }else if(key==='ring'){
   back=orb(286,118,22,n,1.5,[[152,6],[266,5],[292,4]])+orb(271,140,-27,h,1.18,[[201,5],[48,4]],dotted)
   core=C(0,0,123,r)+C(0,0,79,sky)+orb(96,96,0,sky,1.7,[[150,5],[330,6]])+range(4,i=>T(L('M-123 0H-79',sky,5),0,0,-30+90*i))
   front=T(orb(282,48,0,sky,8)+orb(282,48,0,n,2,[[188,4],[315,4]])+bead(...pos(282,48,158),8)+sun(...pos(282,48,49),23,b)+star(0,0,19,n),0,0,-30)
   skybits=sprinkles([[-185,-123,11,r],[-229,35,3],[-126,154,2],[221,74,8,b],[158,141,3],[107,-154,2]])
 }else if(key==='sturm'){
   back=orb(295,118,-19,h,1.3,[[20,5],[194,4]],dotted)+orb(270,131,21,n,1.5,[[274,5],[110,5]])
   const trail=(x,y,len,radius,color)=>T(P('M0 -'+radius+'L'+len+' 0L0 '+radius+'Z',color)+C(0,0,radius,color),x,y,-32)
   core=trail(-53,-61,241,16,b)+trail(-62,38,343,60,r)+trail(73,51,193,14,r)+trail(-4,135,182,7,n)
   front=T(L('M-312 0H338M-264 -97H-77M123 71H250',n,1.65)+L('M-127 0H70',sky,4)+C(-70,0,15,sky)+C(-70,0,8,b)+bead(-234,0,9),0,0,-32)
   skybits=sprinkles([[-235,-62,13,b],[-167,11,2],[-128,-138,3],[3,-170,2],[209,114,10],[240,-12,2],[103,158,2]])
 }else if(key==='dunkelstern'){
   back=orb(179,179,0,h,1.6,[],dotted)+range(4,i=>T(L('M-197 0H-161',n,2),0,0,i*90))+orb(278,97,-23,n,1.45,[[299,5],[203,4],[86,4]])
   core=C(-10,0,125,r)+C(25,2,117,dark?'#4A557C':sky)+C(25,2,113,dark?'#030B18':'#101D33')
   front=star(68,-103,26,sky)+star(68,-103,18,dark?r:n)+T(sun(...pos(278,97,8),22,b)+bead(...pos(278,97,174),9),0,0,-23)
   skybits=sprinkles([[-191,-104,10,violet],[-234,42,2],[196,120,12],[219,53,3,r],[256,-19,2],[-111,171,2]])
 }else throw Error('Unbekanntes Motiv: '+key)
 return group('himmel','<rect width="1200" height="440" fill="'+sky+'"/>')+'<g transform="translate('+cx+' '+cy+')">\n'+group('sterne',skybits)+group('bahnen',back)+group('zentrum',core)+group('vordergrund',front)+'</g>'
}
module.exports={draw,keys}


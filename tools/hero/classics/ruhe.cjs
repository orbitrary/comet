/* Orbitrary · Leise Horizonte · SVG 1200 x 440 */
const M=[
 {
  "id": "umlauf",
  "name": "Umlauf",
  "desc": "Ein blauer Satellit zieht seine Bahn über bewaldeten Hügeln und einer roten Sonne."
 },
 {
  "id": "gezeiten",
  "name": "Gezeiten",
  "desc": "Die rote Sonne setzt sich als dreifache Wellenlinie in einem See fort."
 },
 {
  "id": "luftpost",
  "name": "Luftpost",
  "desc": "Ein kleiner blauer Papierflieger zieht einen Bogen über grüne Hügel."
 },
 {
  "id": "funk",
  "name": "Funkfeuer",
  "desc": "Eine kleine Funkbake sendet drei Bögen durch die untergehende Sonne."
 },
 {
  "id": "pass",
  "name": "Passhöhe",
  "desc": "Zwei geschwungene Linien führen zwischen blauen Bergrücken zu einem roten Sonnenaufgang."
 },
 {
  "id": "sichel",
  "name": "Sichel",
  "desc": "Eine schmale rote Sichel steht über violetten Dünen. Ein Punkt bewegt sich entlang ihrer Bahn."
 }
]
const P=(color,d)=>'<path fill="'+color+'" d="'+d+'"/>'
const C=(x,y,r,f)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>'
const L=(f,w,d)=>'<path fill="none" stroke="'+f+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" d="'+d+'"/>'
const G=(name,art)=>'<g data-layer="'+name+'">\n'+art+'\n</g>\n'
const T=(x,y,k,s,rot=0)=>'<g transform="translate('+x+' '+y+') rotate('+rot+') scale('+k+')">'+s+'</g>'
const star=(x,y,n,c)=>T(x,y,n,P(c,'M-1 0Q-.08 -.08 0 -1Q.08 -.08 1 0Q.08 .08 0 1Q-.08 .08 -1 0Z'))
const pine=(x,y,h,c)=>T(x,y,h/100,P(c,'M-2.5 0V-12H-22L-12 -38L-18 -36L-9 -61L-12 -59L0 -100L12 -59L9 -61L18 -36L12 -38L22 -12H2.5V0Z'))

const palette=dark=>({
 dark,p:dark?'#101D33':'#FFF9EF',n:dark?'#C1CEE4':'#23385A',b:dark?'#76B8FF':'#1559E9',r:dark?'#FF5041':'#F33E2E',
 line:dark?'#9FB3D4':'#374D70',star:dark?'#D2E5FF':'#425878',land:dark?'#071221':'#172B46'
})
function draw(id,dark=false){
 const m=M.find(a=>a.id===id)
 const {p,n,b,r,line,land}=palette(dark)
 const sun=(x,y,s)=>C(x,y,s,r)

 let s=G('himmel','<rect width="1200" height="440" fill="'+p+'"/>')
 if(id==='umlauf'){
  const far=dark?'#293E66':'#BDCEE6',middle=dark?'#1B3255':'#7696BE',deep=dark?'#0E233E':'#36577F'
  s+=G('abend',sun(954,293,76)+star(1093,111,6,b)+C(777,225,2.4,n)+C(970,85,1.9,n))
  const f='M589 345C635 77 1034 45 983 327'
  s+=G('umlaufbahn',L(p,5.2,f)+L(line,1.85,f))
  s+=G('satellit',T(790,134.16,1,P(p,'M-40 -8H40V8H-40Z')+C(0,0,13,p)+C(0,0,9.5,b)+P(b,'M-36 -4H-15V4H-36ZM15 -4H36V4H15Z'),-11.77))
  s+=G('ferne',P(far,'M0 383C177 392 310 390 445 370C590 348 690 287 746 287C823 287 884 341 980 317Q1077 294 1200 327V440H0Z'))
  s+=G('ruecken',P(middle,'M0 368C209 374 308 399 464 378C604 360 659 307 766 319C887 336 916 319 1020 298Q1139 270 1200 286V440H0Z'))
  s+=G('hang',P(deep,'M0 397C160 433 340 353 520 350C684 349 726 391 884 364C1011 346 1114 300 1200 301L1200 440H0Z'))
  s+=G('kiefern',pine(1060,342,50,land)+pine(1139,321,83,land)+pine(1167,315,57,land))

  s+=G('vordergrund',P(land,'M0 410C257 399 383 439 614 416C783 398 903 367 1026 338Q1122 305 1200 307V440H0Z'))
 }else if(id==='gezeiten'){
  const far=dark?'#363D65':'#BBB9D4',ridge=dark?'#252C50':'#757BA7',water=dark?'#13233F':'#E6E7F1',edge=dark?'#080F24':'#252F57',ice=dark?'#839ABE':'#6A7EAD'
  s+=G('abend',sun(934,277,80)+star(780,176,6,n)+C(1044,133,2.5,b))
  s+=G('ufer',P(far,'M0 356L240 359L418 344L574 327L656 312L720 314L795 322L841 332H1200V440H0ZM986 332L1070 310L1097 313L1164 281L1200 266V371H986Z')+P(ridge,'M0 365L253 357L443 340L574 339L649 316L702 321L775 340L935 348L1036 328L1120 285L1156 288L1200 273V440H0Z'))
  s+=G('wasser',P(water,'M0 349L270 352L460 339L648 330L830 327H1200V440H0Z'))
  const wave='M-153 5C-113 8 -103 10 -62 0C-26 -9 5 -19 61 -2C103 10 151 0 223 0'
  s+=G('wellen',T(934,318,1,P(water,wave+'V34H-246Z'))+
   T(934,319,1,L(n,2.1,wave))+T(934,330,.86,L(ice,2.3,wave))+T(934,341,.77,L(b,2.7,wave))+
   P(dark?'#F37D6F':'#FA7668','M894 351L982 349L957 354L943 354L925 358L962 361L894 366L932 361L900 358L915 354ZM928 376L960 373L942 377L909 380Z'))
  s+=G('felsufer',P(edge,'M1200 303L1150 312L1103 342L1022 355L1160 358L1092 366L1200 362ZM0 360L234 367L374 362L562 345L636 341L682 361L625 367L713 377L603 377L648 385L411 403L336 440H0Z'))
  s+=G('steg',P(land,'M586 329H765V335H586ZM684 335H690V354H684ZM745 335H751V360H745ZM597 335H603V362H597Z')+P(ridge,'M729 362H758L749 365H699ZM682 354H696L684 356H673Z'))

  s+=G('vorne',P(land,'M0 361L321 390L585 338L638 329L657 342L625 354L667 361L554 371L449 405L206 440H0ZM876 440L1010 413L1109 406L1200 377V440Z'))
 }else if(id==='luftpost'){
  const far=dark?'#254B59':'#A0C9C4',mid=dark?'#193844':'#538F90',front=dark?'#0D2835':'#245963',end=dark?'#071822':'#123341'
  s+=G('sonne',sun(867,328,58)+C(1016,80,2.3,n)+star(1136,157,6,b))
  s+=G('flugbahn',L(line,2,'M580 357C713 219 889 326 1026 156'))
  const plane=P(b,'M0 0L-91 15L-60 29L-57 52L-40 41L-24 53Z')+P(p,'M-60 29L-8 5L-51 34L-56 49Z')+P(n,'M-51 34L-40 41L-56 50Z')
  s+=G('papierflieger',T(1084,116,.90,plane,-6))
  s+=G('ferne',P(far,'M0 391C302 429 377 309 603 349C700 367 814 387 909 341C1029 286 1126 269 1200 283V440H0Z'))
  s+=G('huegel',P(mid,'M0 384C246 408 407 331 621 331C785 331 938 412 1200 366V440H0Z')+P(front,'M0 409C300 431 353 359 530 374C745 393 848 437 1033 362Q1133 326 1200 329L1200 440H0Z'))
  s+=G('nah',P(end,'M0 439Q127 391 238 397C391 403 431 449 736 427C928 412 1092 339 1200 372V440H0Z'))
 }else if(id==='funk'){
  const back=dark?'#56334A':'#DABFAD',mid=dark?'#392942':'#AF7969',near=dark?'#241D34':'#67485A'
  s+=G('sonne',sun(934,265,89)+C(1082,165,3,b)+star(790,158,5,n))
  const arcs=[21,39,57].map(v=>L(p,4,'M'+(v*.65)+' '+(-v*.76)+' A'+v+' '+v+' 0 0 1 '+(v*.65)+' '+(v*.76))).join('')
  s+=G('sender',L(n,2.8,'M915 305L894 241M873 304L894 241M884 268L905 286M902 268L880 286M894 242V226')+C(894,226,10,p)+C(894,226,6,b)+T(894,226,1,arcs,2))
  s+=G('ferne',P(back,'M0 386L318 349L583 344L719 300L782 300L858 322L955 314L1020 291L1093 297L1176 234H1200V440H0Z'))
  s+=G('klippen',P(mid,'M0 382L244 391L419 343L597 360L756 335L856 287H928L954 319L1043 338L1122 320L1200 282V440H0Z')+
   P(near,'M0 427L102 402L403 404L620 353L723 344L851 287H905L888 302L853 308L777 361L882 360L1036 346L1200 301V440H0Z'))
  s+=G('schatten',P(land,'M0 427L160 404L247 409L455 440ZM595 440L734 395L948 363L1010 362L1138 329L1200 325V440Z'))
 }else if(id==='pass'){
  const far=dark?'#283B60':'#B3CAE4',mid=dark?'#1D3050':'#6F98C0',front=dark?'#152646':'#38618D'
  s+=G('himmelspunkte',sun(891,255,73)+C(761,169,3.8,b)+star(1092,116,7,n))
  s+=G('berg',P(far,'M0 380L248 393L432 344L584 327L666 297L756 236L844 291L924 304L1060 230L1197 284L1200 288V440H0Z')+P(mid,'M0 355L274 395L451 373L665 338L771 272L888 315L1012 268L1121 186L1200 250V440H0Z')+
   P(dark?'#496287':'#E1E9F1','M1008 271L1121 186L1173 228L1125 206L1096 246L1092 226ZM726 277L756 236L793 259L761 247Z'))
  s+=G('kamm',P(front,'M0 406L244 373L423 393L621 332L723 322L881 356L994 305L1102 262L1200 246V440H0Z'))
  s+=G('bahn',P(dark?'#829CC3':'#EAF1F4','M435 440C597 382 1031 385 902 330Q868 315 884 306Q874 316 918 331C1093 384 713 400 622 440Z')+
   P(front,'M504 440C654 384 1030 387 909 331Q901 328 893 322L919 333C1044 387 709 393 571 440Z')+
   C(889,309,6,p)+C(889,309,3.6,b))
  s+=G('hang',P(land,'M0 400L260 394L400 404L520 400L689 380L472 434L458 440H0Z'))

  s+=G('fels',P(land,'M734 440L917 396L972 352L1004 352L1041 330L1090 325L1200 270V440Z'))
 }else if(id==='sichel'){
  const far=dark?'#382C52':'#CCBBD6',mid=dark?'#241E3C':'#8F77AA',front=dark?'#110F25':'#493865',deep=dark?'#070D1E':'#24203C'
  s+=G('bahn',L(line,1.6,'M597 337C698 217 993 159 1183 241Q1215 255 1245 274')+C(680,272.23,9,p)+C(680,272.23,6,b)+C(1124,125,2.5,n))
  s+=G('finsternis',sun(921,205,85)+C(942,190,78,p)+C(942,190,75,dark?'#040B19':'#172440')+star(996,138,10,p)+star(996,138,7,dark?'#FFD9D0':n))
  s+=G('duenen',P(far,'M0 361C127 355 317 377 509 362C724 352 745 302 868 309C973 315 1009 358 1200 272V440H0Z')+
   P(mid,'M0 407C163 391 389 384 525 350C744 297 733 396 1009 323C1095 299 1158 275 1200 275V440H0Z')+
   P(front,'M0 393C249 420 309 354 504 382C707 414 779 348 887 353C1027 358 1088 416 1200 344V440H0Z')+
   P(deep,'M0 414C228 422 391 382 609 415C838 449 1011 343 1200 349V440H0Z'))
 }
 return '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="440" viewBox="0 0 1200 440" role="img" aria-label="'+m.desc+'">\n'+s+'</svg>'
}
module.exports={draw,M}


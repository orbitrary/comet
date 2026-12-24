// Szenen in einem gemeinsamen 1280 × 800-Koordinatenraum.
// Größen der Originalpfade bleiben im Bezugssystem ihrer jeweiligen Vorlage.
const {
  ink, red, blue, white, paper, silver, sky, sand, group, place, shape, solid, line, dot, oval, rect, star, dashed, pieces, grip, paw, standing
} = require('./figur.cjs')
const scene={}

scene.empty=({tilt,tail,scarf,drift,glint})=>{
 const k=pieces('Kiste')
 const crate=place(-1206,20,
    k('kiste-hinten')+tail('Kiste',-8)+scarf('Kiste',-4)+
    tilt(k('hinterpfote-links'),'strampeln-l',1682,336,7,4.4)+
    tilt(k('hinterpfote-rechts'),'strampeln-r',1835,337,-9,4.4,.4)+
    k('koerper','kiste'))
 const bookmark=solid('M-65 101V-83Q-65-104-44-104H44Q65-104 65-83V101L0 58Z',red)+line('M-29-67H29',white,9)
 return crate+drift(place(953,509,bookmark,13),'lesezeichen',-14,21,6)+
   glint(line('M974 354L986 319M1014 381L1042 350',blue,14),'alarm')+dot(829,673,30)
}
scene.search=({tilt,tail,scarf,drift,head})=>{
 const s=pieces('Suche')
 const body=place(-322,31,tail('Suche')+scarf('Suche')+s('koerper','hinterpfote-links','hinterpfote-rechts','pfote-rechts','schal'))
 const mask=tilt(head(748,331,-5,1,-9,5)+dot(735,162,36),'kopf',759,426,-4,7)
 const handle=line('M495 458L680 551',ink,55)+line('M495 458L680 551',red,32)
 const lens=dot(432,416,107,white,16)+dot(432,416,96,sky)+line('M371 393Q377 358 415 350',white,14)
 const hand=grip(625,515,-5,1.08)
 return body+mask+tilt(handle+lens+hand,'suchen',659,535,7,7.6,.5)+
   drift(star(335,200,30)+star(390,172,17,red),'funke',3,-7)
}
scene.filtered=({tilt,drift,head,tail,scarf})=>{
 const s=pieces('Suche')
 const body=place(-514,-49,tail('Suche')+scarf('Suche')+s('schal'))
 const funnel=solid('M282 372H958L712 591V676L573 730V590Z',red)+
   oval(620,369,338,63,red,12)+oval(620,367,300,42,ink)+
   line('M427 465L559 574',paper,13)+line('M605 634V681',paper,11)
 const touch=grip(411,376,-19,1.1)+grip(819,391,23,1.05,true)
 return body+head(520,235,18,.97,9,12)+
   tilt(funnel+drift(dot(736,342,58,blue,11),'kugel',-26,-11,6)+touch,'sieben',615,379,2.4,4.6)+
   tilt(line('M988 383Q1000 359 970 331M1017 388Q1030 337 987 310',blue,11),'rasseln',938,381,12,4.6)
}
scene.locked=({drift,tilt,glint,namedFace})=>{
 const v=pieces('Versteck')
 const lock=line('M737 421V323C737 183 905 183 905 323V421',ink,63)+line('M737 421V323C737 183 905 183 905 323V421',silver,38)+
   rect(630,382,390,310,52,red,14)+line('M666 482V446Q666 423 690 423H769',paper,11)+
   dot(824,505,49,ink)+shape('M806 516L792 604H856L842 516Z',ink)
 const cat=place(95,59,v('koerper','schal-ende','schal')+
   place(447,328,group('translate(-1070 -300)',namedFace('Versteck')),-27,1.19),0,.87)
 return drift(cat,'versteck',-28,10,8)+lock+
   grip(633,476,-20,1.14)+grip(651,581,-10,.97)+
   tilt(dot(300,559,30),'punkt',437,351,7,7)+
   glint(star(961,195,43,blue)+star(1013,145,21,red),'glanz')
}
scene.offline=ctx=>{
 const {head,tilt,motion,move,glint}=ctx
 const ground=place(296,9,standing(ctx))
 const char=tilt(head(629,284,-3,1,1,10),'neigen',615,407,4)
 const wire=line('M172 622C173 720 311 724 325 619L345 535M1114 591C1139 722 963 759 935 606L916 535',ink,36)+
   line('M172 622C173 720 311 724 325 619L345 535M1114 591C1139 722 963 759 935 606L916 535',silver,16)
 const sleeve=line('M510 506Q458 564 396 526M707 531Q798 556 878 518',ink,68)
 const plug=rect(330,467,155,122,40,blue)+rect(468,454,44,146,15,blue)+line('M514 492H573M514 565H573',ink,28)+
   line('M514 492H573M514 565H573',silver,10)+grip(383,482,-20)
 const socket=rect(773,462,155,129,40,red)+rect(737,452,44,146,14,red)+grip(881,479,14,1,true)
 const flash=solid('M663 451L589 542H628L608 609L681 504H642Z',paper,8)
 return wire+ground+char+sleeve+motion(plug,'stecker',{'0,33,78,100':move(0,0),'43,62':move(27,0),'51,70':move(7,0)},6.7)+
   motion(socket,'buchse',{'0,33,78,100':move(0,0),'43,62':move(-22,0),'51,70':move(-5,0)},6.7)+
   glint(flash,'funke',6.7,.67)
}
scene.maintenance=({tail,scarf,namedFace,tilt,glint})=>{
 const w=pieces('Wartung')
 const leg=tail('Wartung')+scarf('Wartung')+w('koerper','hinterpfote-rechts','hinterpfote-links','schal')+
  namedFace('Wartung')
 const bolt=solid('M583 133L618 125L642 154L633 187L598 195L575 169Z',blue,9)+dot(608,159,9,white)
 return place(259,39,leg+tilt(w('werkzeug')+bolt,'drehen',607,159,3.8,7.1)+glint(w('funken'),'blitz',7.1,.7),0,1.04)
}
scene['404']=ctx=>{
 const {tilt,drift,head}=ctx
 const paperMap=solid('M-327-97L-121-127L93-80L315-124V90L93 134L-121 94L-327 126Z',paper,12)+
   shape('M-119-119L92-74V127L-119 88Z',sand)+line('M-120-121V89M93-77V131',ink,8)+
   line('M-319 85Q-214-57-117 54Q-45 95 92 69Q182 36 306 69',silver,21)+
   dashed('M-242-38C-110-70-53 54 26 28S191-56 231-42',ink,9,'10 23')+
   line('M-271-55L-227-20M-269-18L-232-60',red,17)
 const mark=drift(place(179,-32,solid('M0 35C-105-74 105-74 0 35Z',blue,8)+dot(0,-16,11,white)),'ziel',-54,17,7.9)
 return place(290,35,standing(ctx))+tilt(head(615,271,-14,1.04,3,13),'schief',615,432,9)+
   tilt(place(643,495,paperMap+mark+grip(-321,12,8,1.12)+grip(299,2,0,1.13,true),-4),'karte',657,481,4,8,-.25)+
   drift(line('M945 241Q956 192 1000 208Q1033 221 1010 255L975 281',blue,15)+dot(969,317,10),'frage',3,-8)
}
scene.success=ctx=>{
 const {tilt,glint,drift,blink}=ctx,w=pieces('Winken')
 const cheek=w.edit('kopf',{'auge-links':blink(w('auge-links'))})
 const wave=group('translate(94 23) scale(.886)',tilt(w('pfote-rechts'),'gruss',406,469,-7.2,6))
 const check=dot(766,172,84,blue,11)+line('M727 168L760 199L806 142',white,20)
 return place(212,53,standing(ctx)+wave+place(288,367,group('translate(-1075 -395)',cheek),1,.964)+w('arm-links','pfote-links')+
   drift(check,'fertig',-7,-14,6)+glint(star(866,82,33,red)+star(911,149,19,blue),'glanz'),0,.96)
}


scene.loading=({namedFace,tilt,tail,scarf,drift})=>{
 const o=pieces('Orbit')
 const planets=[0,1,2].map(i=>drift(dot(656+i*79,151,28),'punkt',0,-28,2.7,.3*i)).join('')
 return place(200,17,o('sterne','ring')+tail('Orbit')+scarf('Orbit')+o('hinterpfote-rechts','koerper','schal')+
   namedFace('Orbit')+tilt(o('pfote-rechts'),'fangen',495,262,-6.8,5.4)+
   o('planet','ring-vorn','hinterpfote-links','pfote-links')+planets,0,1.04)
}
scene.upload=({tail,scarf,namedFace,drift,tilt,glint})=>{
 const s=pieces('Sprung')
 const cat=tail('Sprung',8)+scarf('Sprung',-5)+s('hinterpfote-rechts','hinterpfote-links','koerper','schal')+
  namedFace('Sprung')+s('pfote-links')+tilt(s('pfote-rechts'),'strecken',597,303,-6.7,5.7)
 const rocket=solid('M-54-21L-89 38V86L-38 62M54-21L89 38V86L38 62',red)+
   solid('M-53 72V-59Q-53-77-35-77H9L53-34V72Z',paper)+
   solid('M9-77V-34H53Z',sky,8)+
   line('M-24 11L0-13L24 11M0-12V45',blue,14)+
   solid('M-26 72L0 139L26 72Z',red,9)
 return place(144,51,drift(cat,'sprung',12,-18,5.7)+
   drift(place(830,108,rocket,27,.93),'rakete',24,-40,5.7,-.65)+
   glint(dashed('M785 268Q770 343 691 412',blue,9,'10 26')+star(688,86,26,red),'funke',5.7))
}
scene.files=ctx=>{
 const {head,tilt,drift}=ctx
 const back=solid('M319 584L301 296Q299 264 331 264H450L506 309H923Q952 309 949 339L924 602Z',sand)
 const folder=solid('M334 673L287 438Q283 408 312 408H965Q996 408 990 439L944 673Q940 698 914 698H362Q339 698 334 673Z',red,13)+
   line('M378 524H520M386 568H461',white,16)+dot(833,594,43,paper)+dot(833,594,31,blue)
 const peek=place(359,-26,standing(ctx),0,.87)+head(627,282,9,.98,0,11)
 return back+drift(peek,'aufstehen',0,-33,6.6)+folder+
  tilt(paw(444,425,-7,1.57)+paw(826,418,7,1.57,true),'tapsen',635,426,2,6.6)+
  drift(star(1011,179,38)+star(1057,124,23,red),'funkeln',3,-14,7)
}
scene.messages=({tail,scarf,drift,tilt})=>{
 const p=pieces('Post')
 const runner=tail('Post')+scarf('Post',8)+
  tilt(p('hinterpfote-links'),'laufen-l',258,512,-9,4)+tilt(p('hinterpfote-rechts'),'laufen-r',357,512,9,4)+p('koerper','schal')+
  group('translate(469 250) rotate(9) translate(-440 -300)',p('kopf'))+
  tilt(group('translate(390 373) rotate(-8 150 100)',p('brief','siegel','satellit'))+p('pfote-links','pfote-rechts'),'brief',385,496,-4,4)
 return place(295,22,drift(runner,'lauf',11,-13,4)+drift(line('M-95 284H34M-36 323H59M-81 492H19',blue,11),'spuren',-26,3,4),0,1.045)
}
scene.notifications=({tail,scarf,tilt,glint,drift})=>{
 const p=pieces('Pause')
 const bell=dot(1,63,24,blue,10)+solid('M-87 55Q-60 31-60-6Q-60-52-16-64V-71Q-16-96 0-96Q16-96 16-71V-64Q60-52 60-6Q60 31 87 55Z',paper)+
  line('M-35-2Q-34-33-10-37',red,11)
 return place(239,48,tail('Pause')+scarf('Pause')+p('koerper','schal')+tilt(p('kopf'),'nicken',273,431,-3.3,4.2)+
  p('tasse','hinterpfote-links','hinterpfote-rechts')+drift(p('note-links').replaceAll(ink,blue),'musik',-12,-14,4.2)+
  tilt(place(686,162,bell,9),'klingen',681,76,-16,7.5)+
  glint(line('M561 118Q555 77 592 60M795 136Q832 165 810 200',blue,11),'klang',7.5,1.3))
}
scene['server-error']=({tail,scarf,namedFace,drift,tilt,glint})=>{
 const c=pieces('Code')
 const steam=solid('M619 234Q553 230 571 178C532 137 597 77 641 114Q696 69 733 126C812 111 822 224 765 229Q742 262 705 239Q670 265 619 234Z',sky)+
    line('M682 143V179',ink,18)+dot(682,212,10,ink)
 return place(211,43,tail('Code')+scarf('Code')+c('koerper','schal')+
  tilt(group('translate(318 264) rotate(23) translate(-1070 -300)',namedFace('Code')),'schauen',365,436,3.8,5.5)+
  c('tastatur')+drift(place(-55,10,c('pfote-rechts')),'tippen-r',0,-15,2.3)+drift(place(-37,-5,c('pfote-links')),'tippen-l',0,-15,2.3,.8)+c('laptop')+
  drift(steam,'rauch',16,-26,5.8)+glint(dot(633,365,15,silver,8)+dot(668,300,23,silver,8),'blasen',5.8),0,1.03)
}
scene.timeout=({tilt,tail,scarf,drift,glint})=>{
 const p=pieces('Schlaf')
 const timer=solid('M-57-76H57Q56-20 12 0Q56 20 57 76H-57Q-56 20-12 0Q-56-20-57-76Z',paper,9)+
   shape('M-37-48H37Q37-30 0-8Q-37-30-37-48ZM-35 62Q0 24 35 62Z',blue)+
   drift(dot(0,27,6),'sand',0,-33,2)+rect(-79,-96,158,24,9,red,9)+rect(-79,72,158,24,9,red,9)
 return place(180,18,p('sterne','koerper')+scarf('Schlaf')+p('schal')+
  drift(p('kopf'),'atmen',2,9,5.2)+p('mond')+tail('Schlaf',-3)+p('pfote-links','pfote-rechts','satellit')+
  tilt(place(830,184,timer,16),'ablauf',830,184,-9,8.2)+glint(star(817,360,27),'stern',7.2))
}
scene['sign-in']=({tail,scarf,head,tilt,drift})=>{
 const w=pieces('Wartung')
 const leg=tail('Wartung')+scarf('Wartung')+w('koerper','hinterpfote-rechts','hinterpfote-links','schal')
 const key=solid('M-220-47H293L343 2L302 49H250L217 12L186 49H146L123 25L103 49H-220Z',silver,12)+
   line('M-196-24H257',white,10)+dot(-288,0,101,red,12)+dot(-288,0,46,paper,11)
 const pendant=oval(133,662,32,55,'none',10)+dot(133,706,37,blue,9)
 return place(286,5,leg+head(306,258,4,.85,6,-6)+
  tilt(place(367,406,key,-41)+tilt(pendant,'anhaenger',137,624,12,4.8)+w('pfote-links','pfote-rechts'),'schluessel',392,425,-3.6,7)+
  drift(star(686,165,33)+star(639,97,22,red),'blitz',6,-8))
}

scene.drafts=({tail,scarf,head,drift,tilt})=>{
 const c=pieces('Code')
 const paperSheet=solid('M77 672L397 504L835 537L647 712Z',paper,12)+
   line('M159 647L269 597M184 660L289 610',silver,10)+
   place(506,634,oval(0,0,133,34,'none',9,blue)+dot(573-506,-30,18,red),-11)
 const pencil=solid('M-34-346Q-34-386 0-386Q34-386 34-346V-76L0 0L-34-76Z',red)+
   rect(-35,-341,70,37,5,silver,10)+shape('M-28-76H28L0-17Z',paper)+
   shape('M-12-29H12L0-5Z',ink)+line('M-14-279V-105',paper,8)
 const scribble=place(511,604,pencil,31)+grip(572,468,6,1.2,true)
 return place(204,21,tail('Code')+scarf('Code')+c('koerper','schal')+
   tilt(head(321,278,27,.97,9,13),'lesen',319,408,6,5.1)+
   line('M421 446Q491 522 574 465',ink,78)+paperSheet+place(-72,8,c('pfote-links'))+
   drift(tilt(scribble,'stift',513,601,5,4.3),'kritzeln',47,-8,4.3)+star(625,124,39)+star(679,73,20,red))
}
scene.calendar=ctx=>{
 const {head,tilt,motion,move}=ctx
 const rings=[-113,111].map(x=>rect(x-13,-145,26,54,10,silver,9)).join('')
 const cal=rect(-193,-122,386,244,27,paper,12)+
  solid('M-193-53V-94Q-193-122-165-122H165Q193-122 193-94V-53Z',red,10)+rings+
  [0,70].flatMap(y=>[-114,-38,38,114].map(x=>rect(x-21,y-20,42,37,8,sand,0))).join('')+
  motion(dot(-38,-2,28,blue),'termin',{'0,33,88,100':move(0,0),'43,78':move(38,-24),'52,69':move(76,0)},7.5)
 return place(318,31,standing(ctx)+tilt(head(314,267,19,.98,9,6),'plan',311,375,3.8,7.5)+
   tilt(place(378,483,cal+grip(-180,14,-5,1.03)+grip(185,13,5,1.03,true),-6),'kalender',367,468,-3.3,7.5)+
   star(620,179,38)+star(679,133,19,red))
}
scene.update=({tilt,namedFace,scarf,glint})=>{
 const p=pieces('Seil')
 const swing=p.edit('akrobat',{kopf:namedFace('Seil'),'schal-ende':scarf('Seil')})
 const loop=line('M-98 0A98 98 0 0 1 77-60M98 0A98 98 0 0 1-77 60',red,28)+
   shape('M93-31L13-46L90-110ZM-93 31L-13 46L-90 110Z',red)+dot(0,0,31)
 return place(221,0,p('seil')+tilt(swing,'baumeln',373,109,3.9,6.1)+
   tilt(place(686,518,loop,-12),'erneuern',686,518,-42,6.1,.35)+
   glint(star(690,299,36)+star(751,258,17,red),'funke',6.1,.9),0,1.07)
}
scene.comments=({head,tail,scarf,tilt,motion,move})=>{
 const s=pieces('Suche')
 const pose=tail('Suche')+scarf('Suche')+s('koerper','hinterpfote-links','hinterpfote-rechts','pfote-rechts','schal')+
   tilt(head(1073,303,7,1,6,-6),'raunen',1075,412,-3.7,7.2)+
   tilt(s('pfote-links'),'psst',998,502,8,7.2)
 const bubble=solid('M1336 71H1541Q1573 71 1573 103V193Q1573 224 1541 224H1396L1337 270V224Q1297 224 1297 187V107Q1297 71 1336 71Z',blue)+
   [0,1,2].map(i=>motion(dot(1373+62*i,148,19,white),'sprechen',{'0,37,59,100':move(0,0),47:move(0,-16)},5.4,.32*i)).join('')
 return place(-551,28,pose+bubble)
}
scene.download=ctx=>{
 const {head,tail,scarf,tilt,drift}=ctx
 const s=pieces('Suche')
 const canopy=line('M-157 11L-42 183M157 11L42 183M-57 11L-36 183M57 11L36 183',ink,9)+
   solid('M-157 11C-147-180 147-180 157 11Q109-20 57 11Q0-21-57 11Q-103-17-157 11Z',red)+
   solid('M-57 11C-40-180 40-180 57 11Q0-21-57 11Z',paper,9)+
   rect(-77,152,154,121,13,sky,11)+rect(-85,138,170,34,8,silver,9)+
   line('M0 197V243M-27 220L0 247L27 220',blue,14)
 const body=place(-371,94,tail('Suche')+scarf('Suche')+s('koerper','hinterpfote-links','hinterpfote-rechts','schal'),0,.92)
 const arms=line('M579 535Q444 492 376 392M716 514Q813 519 867 433',ink,76)+
   grip(374,386,11,1.22)+grip(866,420,-5,1.22,true)
 return body+tilt(arms,'greifen',635,535,-3.4,6.5)+head(615,344,-7,.93,9,-14)+
   drift(place(902,171,canopy,5,.82),'schirm',47,-40,6.5)+
   drift(star(396,147,29,red)+star(350,204,44),'glanz',5,-9)
}
scene.trash=({tilt,drift,head})=>{
 const bin=solid('M-191-8L-166-294Q-162-324-130-324H130Q162-324 166-294L191-8Z',blue,13)+
   line('M-101-252L-113-74M0-252V-74M101-252L113-74',sky,21)+
   rect(-219,-54,438,65,21,silver,12)
 const crumple=solid('M-55-1L-34-51L14-42L47-57L55-25L67 14L21 48L-11 38L-35 47Z',paper,9)+
   line('M-34-47L-15-10L22-25L4 13L20 46M-15-8L-39 16',silver,9)
 return tilt(place(506,463,bin,27,1.2),'eimer',391,437,-4.8,7.4)+
   place(603,530,oval(0,0,157,120,ink))+
   tilt(head(671,534,31,.91,12,10),'spaehen',588,561,5,7.4)+
   paw(502,663,-13,1.4)+paw(779,673,11,1.28,true)+
   drift(tilt(place(980,645,crumple,11),'knuellen',980,645,48,7.4),'rollen',47,0,7.4)+
   star(950,360,36,red)+star(998,300,18)+dot(320,591,35)
}
module.exports=scene

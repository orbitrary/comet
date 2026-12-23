'use strict'
const {R,W,A,I,S,p,l,dot,disc,oval,ring,box,g,tr,rep,star,gear,sun}=require('./primitives.cjs')
module.exports=['Planning and progress','Planung und Fortschritt',[
  ['flag','Milestone','Meilenstein',2,
    l('M22 10V109M5 110H39',7,R)+p('M30 19C61-8 81 40 112 13V68C77 95 64 48 30 74Z')+star(55,40,14)],
  ['hourglass','Waiting time','Wartezeit',19,
    box(11,4,98,10,5)+box(11,106,98,10,5)+p('M20 18H100Q99 43 68 60Q99 77 100 102H20Q21 77 52 60Q21 43 20 18Z')+
    p('M31 26H89L82 39H38ZM30 95Q30 84 60 64Q90 84 90 95L60 82Z',W),12],
  ['alarm','Alarm clock','Wecker',12,
    disc(60,64,45)+p('M7 39A22 22 0 0 1 36 11ZM113 39A22 22 0 0 0 84 11Z')+l('M35 96 24 113M85 96 96 113',7,R)+
    l('M60 39V64L79 75',7)+dot(60,64,6)+rep(4,i=>g(90*i,dot(60,28,2.7),60,64)),-10],
  ['calendar','Appointment','Termin',5,
    box(9,17,102,94,10)+l('M9 43H111M33 15V26M87 15V26',5)+box(25,4,16,30,7,W)+box(79,4,16,30,7,W)+
    box(29,3,8,27,4)+box(83,3,8,27,4)+rep(7,i=>box(23+21*(i%4),56+24*Math.floor(i/4),12,12,2,W))+star(92,86,11),6],
  ['tools','Toolbox','Werkzeugkoffer',1,
    box(35,12,50,33,8)+box(43,20,34,25,2,W)+box(3,34,114,71,10)+l('M3 62H117',5)+
    rep(2,i=>tr(61*i,0,box(20,50,19,26,4,W)+box(25,54,9,17,2))),-7],
  ['battery','Energy reserve','Energievorrat',17,
    box(1,28,107,64,10)+box(112,46,8,28,3)+box(9,36,91,48,3,W)+box(14,41,26,38,2)+
    box(45,41,26,38,2)+box(76,41,9,38,2),-19],
  ['pinwheel','Brainstorming','Ideenfindung',11,
    l('M60 61V119',6,R)+rep(4,i=>g(90*i+24,p('M63 51 110 4V30Q110 51 94 51Z'),60,54))+dot(60,54,11)+disc(60,54,7)],
  ['target','Target','Ziel',2,
    disc(54,66,50)+ring(54,66,35,6)+ring(54,66,18,6)+l('M54 66 101 19',13)+l('M54 66 101 19',6,R)+
    p('M88 31 89 15 105 0V15H120L104 31Z')],
  ['medal','Award','Auszeichnung',6,
    p('M12 5H43L60 32H89L77 49H43ZM64 27 77 5H108L93 27Z')+disc(60,79,40,W)+disc(60,79,35)+gear(60,77,22,W),8],
  ['cup','Success','Erfolg',1,
    p('M27 8H93Q95 76 60 76Q25 76 27 8Z')+l('M28 20H5Q5 55 38 60M92 20H115Q115 55 82 60',7,R)+
    gear(60,37,18,W)+box(53,68,14,30,2)+box(39,92,42,12,4)+box(26,101,68,11,5),-7],
  ['chart','Growth','Entwicklung',11,
    box(9,76,27,34,4)+box(46,57,27,53,4)+box(83,39,27,71,4)+l('M11 56 48 33 67 40 106 9M87 9H106V28',7,R)],
  ['timer','Stopwatch','Stoppuhr',4,
    disc(60,69,46)+box(54,9,12,17,4)+box(41,2,38,12,4)+g(39,box(48,6,24,10,4),60,69)+p('M60 69V34A35 35 0 0 1 90 87Z',W)+
    dot(60,69,7)+l('M60 69 90 87',5)+rep(7,i=>g(i*30+150,dot(60,34,3),60,69))]
]]

'use strict'
const {R,W,A,I,S,p,l,dot,disc,oval,ring,box,g,tr,rep,star,gear,sun}=require('./primitives.cjs')
module.exports=['Everyday life and leisure','Alltag und Freizeit',[
  ['coffee','Coffee break','Kaffeepause',22,
    p('M11 40H93Q95 97 66 97H38Q9 97 11 40Z')+l('M93 48Q114 44 114 61Q114 80 82 80',7,R)+
    l('M7 105H106',6,R)+rep(3,i=>tr(20*i,0,l('M32 29C23 20 41 16 32 7',5,R)))+star(46,66,14)],
  ['teapot','Teapot','Teekanne',6,
    p('M24 46H88Q116 92 81 105H35Q12 101 7 80L-3 32 10 35 27 61ZM25 41Q54 3 87 41Z')+
    l('M92 55Q118 40 118 63Q118 87 92 89',7,R)+disc(56,19,8)+star(49,72,16)+star(67,63,7)],
  ['pizza','Pizza slice','Pizzastück',2,
    p('M7 21Q60-10 113 21L106 33Q60 6 14 33ZM16 38Q60 12 104 38L60 118Z')+
    dot(43,46,9)+dot(68,76,8)+dot(80,46,6)+l('M60 40 64 48M48 63 55 60',4),-21],
  ['cake','Birthday','Geburtstag',2,
    box(10,48,100,55,7)+l('M3 109H117',7,R)+l('M10 72q10-16 20 0t20 0t20 0t20 0t20 0',5)+
    rep(3,i=>tr(29*i,0,box(25,27,12,17,3)+p('M31 0Q15 20 31 23Q47 20 31 0Z')))],
  ['picnic','Picnic basket','Picknickkorb',5,
    p('M7 53H113L101 103Q100 110 93 110H27Q20 110 19 103Z')+box(0,37,120,11,5)+
    l('M25 42 46 7M95 42 74 7',8,R)+l('M34 65 39 96M52 65 54 96M68 65 66 96M86 65 81 96',5)],
  ['sock','Sock','Socke',4,
    p('M39 10H99V67Q99 113 48 113H25Q3 113 3 93Q3 75 24 73H39Z')+l('M39 25H99M39 36H99M20 74Q41 89 29 113M99 62Q70 63 78 106',5),20],
  ['tennis','Tennis','Tennis',11,
    g(37,oval(60,40,33,45)+l('M60 72V124',14,R)+rep(3,i=>tr(i*13,0,l('M47 13V66',4)))+rep(4,i=>tr(0,i*13,l('M39 20H81',4))))+
    disc(23,39,16)+l('M14 26Q30 28 37 46',4)],
  ['bicycle','Bicycle','Fahrrad',11,
    ring(22,80,23,7,R)+ring(98,80,23,7,R)+l('M22 80 45 45 82 45 57 80H22M57 80 39 33M30 33H47M98 80 76 16H94',6,R)+disc(57,80,7)],
  ['dice','Dice','Würfel',1,
    box(12,12,96,96,17)+dot(35,35,9)+dot(85,35,9)+dot(60,60,9)+dot(35,85,9)+dot(85,85,9),-19],
  ['knight','Chess knight','Springer',13,
    p('M25 91Q26 68 51 49L28 60Q23 63 19 58L11 48 35 21 32 1 54 12Q100 14 98 91Z')+
    l('M67 27Q85 38 84 78',5)+dot(42,32,4)+box(13,96,94,15,4)],
  ['cards','Card game','Kartenspiel',8,
    g(-14,box(13,11,69,96,8)+l('M23 23V45',5),45,74)+g(12,box(35,10,79,106,13,W)+box(40,15,69,96,8)+
    p('M74 81C33 55 68 40 74 55C81 40 116 55 74 81Z',W)+dot(53,29,4)+dot(96,97,4),74,63)],
  ['lamp','Reading lamp','Leselampe',12,
    p('M38 5H82L106 68H14Z')+l('M60 60V108M29 109H91M88 68V88',7,R)+disc(88,89,6)+
    l('M47 19 35 51',5)+star(15,86,8,R)]
]]

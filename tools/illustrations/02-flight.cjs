'use strict'
const {R,W,A,I,S,p,l,dot,disc,oval,ring,box,g,tr,rep,star,gear,sun}=require('./primitives.cjs')
module.exports=['Spaceflight','Raumfahrt',[
  ['rocket','Rocket launch','Raketenstart',12,
    p('M60 0C87 19 90 60 74 91H46C30 60 33 19 60 0Z M38 46L20 72V100L46 84Z M82 46 100 72V100L74 84Z')+
    l('M37 50Q39 68 45 83M83 50Q81 68 75 83M42 25H78',4)+dot(60,48,13)+dot(60,48,7,R)+p('M49 96H71Q69 108 60 118Q51 108 49 96Z'),32],
  ['satellite','Satellite','Satellit',5,
    box(42,40,36,45,5)+box(0,43,37,39,4)+box(83,43,37,39,4)+l('M18 45V80M102 45V80M3 62H34M86 62H117',3)+
    p('M35 10A25 25 0 0 0 85 10Z M47 90H73L80 102H40Z')+l('M60 10V1M44 21Q60 31 76 21',4)+dot(60,2,4.5,R)+l('M60 8V2',4,R)+l('M50 70H70',4),-25],
  ['dome','Observatory','Sternwarte',21,
    p('M11 68A49 49 0 1 1 109 68Z')+l('M37 18Q82 20 80 68M65 16Q105 25 103 68',4)+l('M86 46 106 23',13,W)+l('M86 46 106 23',6,R)+l('M100 18 112 28',7,R)+
    p('M17 73H103V102H110V111H10V102H17Z')+box(31,83,12,16,2,W)+box(54,83,12,16,2,W)+box(77,83,12,16,2,W)],
  ['array','Radio telescope','Radioteleskop',14,
    p('M10 15 101 74C37 101-3 72 10 15Z')+l('M25 47Q35 66 64 68',5)+
    l('M57 43 77 13',6,R)+dot(77,13,7,R)+l('M93 9Q105 15 106 28M90 20Q95 22 96 28',4,R)+p('M46 81 30 110H91L76 81Z')+l('M21 111H98',7,R)],
  ['capsule','Return to Earth','Rückkehr zur Erde',11,
    p('M10 51Q17-17 84 7Q107 18 110 51Q92 37 78 51Q60 37 42 51Q26 37 10 51Z')+l('M38 43Q38 18 60 4Q81 17 81 43',4)+
    l('M14 55 48 86M42 55 54 84M106 55 72 86M78 55 66 84',3,R)+p('M41 109 49 84H71L79 109Q60 119 41 109Z')+dot(60,97,5),11],
  ['visor','Space helmet','Raumhelm',11,
    box(7,51,106,32,8)+disc(60,54,46)+box(31,91,58,18,6)+l('M32 96Q60 89 88 96',4)+box(23,30,74,49,21,W)+box(30,37,60,35,16)+
    l('M40 53Q41 44 52 44',4)+star(72,58,9)+dot(85,85,3)+dot(35,85,3),-10],
  ['rover','Lunar rover','Mondfahrzeug',19,
    p('M5 46H43L54 59H109V80H12Z')+box(65,35,22,25,4)+l('M76 37V14M25 44V19M101 60V47',5,R)+
    box(58,8,35,19,4)+dot(68,17,5)+dot(83,17,3)+p('M7 7 42 19Q20 36 7 7')+l('M20 68H43',4)+
    rep(3,i=>disc(23+i*37,91,20,W)+disc(23+i*37,91,16)+dot(23+i*37,91,6)),-7],
  ['shuttle','Space shuttle','Raumgleiter',4,
    p('M60 1C76 13 74 33 75 49L111 86V101L74 94V105H46V94L9 101V86L45 49C46 33 44 13 60 1Z')+p('M49 30Q60 22 71 30L68 38Q60 33 52 38Z',W)+
    l('M45 51V96M75 51V96M60 80V98',4)+p('M47 109H73L77 117H43Z'),37],
  ['station','Orbital station','Orbitalstation',3,
    ring(60,60,45,13,R)+rep(6,i=>g(i*60,l('M60 15V37',7,R)+box(53,3,14,24,3,R)))+
    disc(60,60,26)+box(54,0,12,12,3)+dot(60,60,14)+disc(60,60,7),-15],
  ['lander','Landing module','Landemodul',17,
    p('M29 66V40L44 24H76L91 40V66Z M27 70H93V82H27Z')+l('M60 26V9',4,R)+dot(60,8,5,R)+box(38,42,18,14,4,W)+box(64,42,18,14,4,W)+
    l('M28 75 10 104M3 104H22M92 75 110 104M98 104H117',6,R)+p('M37 96 45 86H75L83 96Z')+l('M48 101V109M60 101V117M72 101V109',4,R)],
  ['balloon','High-altitude balloon','Höhenballon',6,
    p('M60 2C113 2 110 61 74 87H46C10 61 7 2 60 2Z')+l('M59 3C33 18 39 61 54 84M61 3C87 18 81 61 66 84M24 49Q60 60 96 49',4)+
    l('M48 87 53 99M72 87 67 99',4,R)+p('M45 97H75L71 115H49Z'),-10],
  ['saucer','Flying saucer','Fliegende Untertasse',10,
    oval(60,60,59,18)+p('M28 51A32 32 0 0 1 92 51Z')+l('M22 46Q60 58 98 46M43 40Q44 29 57 27',5)+rep(5,i=>dot(19+i*20.5,[60,63,64,63,60][i],4))+
    l('M44 85 30 103M60 86V110M76 85 90 103',5,R),-11]
]]


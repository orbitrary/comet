'use strict'
const {R,W,A,I,S,p,l,dot,disc,oval,ring,box,g,tr,rep,star,gear,sun}=require('./primitives.cjs')
module.exports=['Software and technology','Software und Technik',[
  ['terminal','Command line','Befehlszeile',12,
    box(4,17,112,86,10)+l('M5 38H115M30 54 46 68 30 82M58 82H86',5)+dot(17,28,3)+dot(27,28,3)+dot(37,28,3),-5],
  ['source','Source code','Quellcode',22,
    disc()+l('M38 43 21 60 38 77M82 43 99 60 82 77M68 34 52 86',7)],
  ['laptop','Laptop','Notebook',0,
    box(10,17,100,72,8)+box(18,25,84,55,2,W)+p('M0 94H45L49 98H71L75 94H120Q118 107 106 107H14Q2 107 0 94Z')+disc(60,52,15)+
    g(-24,oval(60,52,29,7)+oval(60,52,24,4,W)+disc(60,52,10),60,52)],
  ['chip','Microprocessor','Mikroprozessor',18,
    box(19,19,82,82,8)+box(33,33,54,54,6,W)+box(39,39,42,42,3)+dot(49,49,4)+rep(4,i=>g(i*90,l('M33 5V20M51 5V20M69 5V20M87 5V20',7,R))),-12],
  ['branch','Version branch','Versionszweig',21,
    l('M32 20V100M32 80C32 48 88 71 88 31',12,R)+ring(32,21,15,9,R)+ring(32,99,15,9,R)+ring(88,26,15,9,R)+dot(32,21,10)+dot(32,99,10)+dot(88,26,10),-9],
  ['experiment','Test run','Testlauf',11,
    p('M44 11H76V47L108 96Q116 111 99 111H21Q4 111 12 96L44 47Z')+l('M38 11H82',8,R)+p('M52 17H68V46L80 66Q64 56 39 68L52 46Z',W)+
    dot(43,83,6)+dot(65,92,8)+dot(78,75,4)+dot(61,56,4,R)+dot(93,39,6,R)+dot(87,22,3,R),10],
  ['bug','Debugging','Fehlersuche im Code',1,
    p('M37 33A23 23 0 1 1 83 33Z')+l('M46 17 35 6M74 17 85 6M32 60 12 46V32M88 60 108 46V32M29 70H5M91 70H115M28 86 13 96V109M92 86 107 96V109',6,R)+
    box(23,38,74,73,30)+l('M60 40V111',5)+dot(42,59,5)+dot(78,59,5)+dot(36,79,4)+dot(84,79,4),-12],
  ['database','Database','Datenbank',7,
    p('M15 24H105V94C105 117 15 117 15 94Z')+oval(60,24,45,17)+rep(3,i=>l('M15 '+(24+23*i)+'c0 23 90 23 90 0',5))+dot(30,93,4)+dot(43,97,4)],
  ['network','Network','Netzwerk',4,
    rep(5,i=>g(72*i,l('M60 12V60',7,R)+disc(60,12,12)))+disc(60,60,24)+ring(60,60,14,5),18],
  ['cube','Software package','Softwarepaket',2,
    p('M60 3 109 30V90L60 117 11 90V30Z')+l('M11 30 60 58 109 30M60 58V117M34 16 84 44V65',5),-9],
  ['bot','Automation','Automatisierung',15,
    box(11,28,98,68,17)+box(0,49,8,26,4)+box(112,49,8,26,4)+l('M60 27V12',6,R)+disc(60,9,8)+
    box(24,42,72,32,14,W)+box(37,49,10,18,5)+box(73,49,10,18,5)+l('M47 84H73',5)+box(37,101,46,10,3),5],
  ['pulse','System diagnostics','Systemdiagnose',23,
    disc()+l('M13 61H33L47 33 65 88 78 52 85 61H107',6)]
]]


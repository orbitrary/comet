'use strict'
const {R,W,A,I,S,p,l,dot,disc,oval,ring,box,g,tr,rep,star,gear,sun}=require('./primitives.cjs')
module.exports=['Access and protection','Zugang und Schutz',[
  ['shield','Protected','Geschützt',22,
    p('M60 4Q81 18 108 19V49Q108 94 60 116Q12 94 12 49V19Q39 18 60 4Z')+l('M34 57 53 76 86 41',9),-6],
  ['key','Key','Schlüssel',11,
    disc(35,60,35)+p('M65 48H114L122 58V70H111V83H96V71H89V79H78V70H65Z')+dot(25,60,11),-39],
  ['fingerprint','Fingerprint','Fingerabdruck',11,
    l('M25 21C51-4 93 5 105 38M12 82C17 62 8 44 31 26Q42 18 55 18M68 19Q98 25 99 59Q100 71 109 79M23 95Q30 76 29 57C30 24 79 16 87 53Q89 76 102 91M35 105Q44 78 42 57C43 37 74 34 75 58Q76 86 92 103M48 110Q55 86 54 60C54 52 63 52 63 60Q64 88 78 111M60 114L62 99',6,R),-10],
  ['safe','Safe','Tresor',10,
    box(6,13,108,90,10)+box(15,22,90,72,6,W)+box(20,27,80,62,3)+box(17,107,19,7,2)+box(84,107,19,7,2)+
    ring(56,58,18,5)+dot(56,58,5)+rep(3,i=>g(i*120,l('M56 41V58',4),56,58))+box(86,45,6,26,3,W)],
  ['incognito','Incognito','Inkognito',1,
    p('M23 46 35 15Q37 10 43 12L60 17 77 12Q83 10 85 15L97 46Z')+box(2,51,116,11,5)+
    disc(32,90,23)+disc(88,90,23)+l('M53 88Q60 82 67 88',7,R)+l('M20 88Q21 80 29 78M76 88Q77 80 85 78',4.5),-9],
  ['otp','One-time passcode','Einmalcode',7,
    box(24,2,72,116,13)+box(30,18,60,78,3,W)+dot(60,106,5)+l('M54 10H66',4)+
    box(1,32,118,50,12,W)+box(4,36,112,42,9)+rep(4,i=>tr(21+i*26,57,rep(3,j=>g(j*60,l('M0-8V8',4.3),0,0)))),8],
  ['seal','Verified','Geprüft',16,
    rep(12,i=>g(i*30,disc(60,20,15)))+disc(60,60,47)+ring(60,60,36,5)+gear(60,59,25,W)],
  ['identity','Staff pass','Dienstausweis',17,
    box(17,24,86,92,10)+box(38,32,44,13,6,W)+box(49,4,22,36,6)+dot(60,16,5)+
    dot(60,64,12)+p('M39 91Q41 79 60 79Q79 79 81 91Z',W)+l('M43 103H77',5),-10],
  ['umbrella','Umbrella','Regenschirm',3,
    p('M2 66A58 54 0 0 1 118 66Q103 52 89 66Q74 52 60 66Q46 52 31 66Q17 52 2 66Z')+
    l('M31 63Q33 27 60 12Q87 27 89 63',5)+l('M60 5V13M60 68V99A14 14 0 0 1 32 99',6,R),12],
  ['buoy','Life buoy','Rettungsring',5,
    ring(60,60,55,4,R)+ring(60,60,37,29,R)+rep(4,i=>g(90*i,p('M48 9 72 9 66 40 54 40Z',W)))+dot(60,60,22),-23],
  ['gate','Entrance','Eingang',23,
    p('M16 107V50A44 44 0 0 1 104 50V107H80V52A20 20 0 0 0 40 52V107Z')+l('M7 111H113',7,R)+
    l('M20 65H36M84 65H100M55 25 50 7M65 25 70 7',4)+l('M47 70H73M61 58 73 70 61 82',6,R)],
  ['ticket','Ticket','Eintrittskarte',5,
    p('M10 24H110Q118 24 118 32V48A12 12 0 0 0 118 72V88Q118 96 110 96H10Q2 96 2 88V72A12 12 0 0 0 2 48V32Q2 24 10 24Z')+
    gear(47,59,23,W)+l('M83 24V96',5,W,'6 10'),-21]
]]

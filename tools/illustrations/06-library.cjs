'use strict'
const {R,W,A,I,S,p,l,dot,disc,oval,ring,box,g,tr,rep,star,gear,sun}=require('./primitives.cjs')
module.exports=['Knowledge and writing','Wissen und Texte',[
  ['journal','Notebook','Notizbuch',2,
    box(21,8,83,104,10)+rep(5,i=>tr(0,18*i,box(18,19,17,10,5,W)+box(10,21,21,6,3)))+
    box(43,29,44,24,3,W)+l('M51 41H78',4,R)+p('M65 112V79H85V112L75 103Z',W),-10],
  ['pages','Open book','Offenes Buch',9,
    p('M2 23Q29 12 57 27V105Q29 90 2 101ZM118 23Q90 12 63 27V105Q90 90 118 101Z')+
    rep(3,i=>tr(0,i*16,l('M14 40Q28 36 45 42',4.5)))+p('M81 18H102V66L91 56 81 66Z',W)+p('M84 9H99V58L91 51 84 58Z')],
  ['quill','Quill','Schreibfeder',6,
    p('M22 98Q9 75 29 44L33 59 38 33Q66 3 114 4Q109 27 97 50L76 54 90 61Q78 75 62 81L49 80 54 86Q33 93 22 98Z')+
    l('M22 98Q42 63 85 32',5)+l('M7 115Q14 102 27 89',5,R),-3],
  ['nib','Fountain pen','Füllhalter',12,
    p('M26 44H94L103 62 60 118 17 62Z')+box(18,23,84,16,6)+box(33,5,54,18,3)+l('M60 64V118',5)+dot(60,64,11),32],
  ['clipboard','Checklist','Prüfliste',18,
    box(17,16,86,99,10)+box(34,7,52,30,7,W)+box(39,10,42,21,4)+disc(60,11,11)+dot(60,11,4)+
    rep(3,i=>tr(0,i*20,l('M31 51L35 55 43 45M56 51H85',5))),8],
  ['scroll','Parchment scroll','Schriftrolle',20,
    p('M31 7H98Q115 7 115 24V31H96V92Q96 112 78 112H19L11 88H22V25Q22 12 31 7Z')+
    l('M91 31V21Q91 8 104 8M22 83H70V97Q70 110 83 110',5)+p('M4 86H67V96Q67 105 73 112H21Q4 112 4 95Z')+
    l('M38 31H68M38 48H78M38 65H57',5),9],
  ['graduation','Graduation','Abschluss',5,
    p('M20 53H100V85Q60 113 20 85Z')+l('M9 49 60 75 111 49',7)+p('M-3 43 60 14 123 43 60 71Z')+
    l('M60 40 95 55',4)+l('M107 53V88',5,R)+box(101,83,12,18,5),-6],
  ['newspaper','Newspaper','Nachrichtenblatt',13,
    p('M6 17H95V88Q95 102 103 102H20Q6 102 6 88ZM100 38H115V88Q115 98 106 98Q100 98 100 88Z')+
    l('M21 33H80',8)+box(19,47,30,26,2,W)+l('M60 49H81M60 60H81M60 71H81M21 85H81',5),-7],
  ['drawer','Card file','Karteikasten',4,
    box(24,12,72,48,5)+box(15,21,90,44,7,W)+box(19,26,82,41,5)+box(8,36,104,49,7,W)+box(13,41,94,45,6)+
    box(1,51,118,64,8,W)+box(5,56,110,54,8)+box(41,69,38,19,4,W)+l('M49 78H71',4,R)],
  ['shelf','Library','Bibliothek',11,
    box(9,24,22,73,4)+box(36,9,24,88,4)+g(-18,box(85,20,23,77,4)+l('M85 34H108M85 83H108',5),96,96)+
    l('M9 39H31M9 79H31M36 22H60M36 32H60',5)+dot(48,81,5)+l('M4 105H116',6,R)],
  ['atom','Atomic model','Atommodell',11,
    rep(3,i=>g(i*60,p('M60 2A25 58 0 1 1 60 118A25 58 0 1 1 60 2M60 8A19 52 0 1 0 60 112A19 52 0 1 0 60 8')+disc(60,5,7)))+disc(60,60,11),13],
  ['typewriter','Typewriter','Schreibmaschine',17,
    box(25,4,70,53,4)+l('M39 19H81M39 30H62',5)+box(3,43,114,11,4)+p('M17 59H103L118 100Q120 111 108 111H12Q0 111 2 100Z')+
    rep(7,i=>dot(24+i*12,70,3.8))+rep(8,i=>dot(18+i*12,83,3.8))+box(33,93,54,8,4,W)]
]]

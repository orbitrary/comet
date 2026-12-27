'use strict'
const {R,W,p,l,dot,disc,oval,box,g,tr,rep,star}=require('./primitives.cjs')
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
    rep(7,i=>dot(24+i*12,70,3.8))+rep(8,i=>dot(18+i*12,83,3.8))+box(33,93,54,8,4,W)],
  ['catalogue-card','Catalogue card divider','Trennkarte im Katalog',0,
    tr(0.5,-4,g(-11,box(8,21,106,82)+box(17,9,38,26,6)+l('M5 33H117',5)+box(3,37,110,75,7)+dot(58,99,5)+
      l('M18 53H93M18 66H61M18 79H80',5)+box(64,20,41,6,2,W)+l('M65 16H97',5,R))),0,0.951],
  ['embosser','Archive embosser','Prägestempel des Archivs',1,
    tr(-5,6,g(-7,box(9,88,103,23,6)+p('M9 96V42Q9 20 34 20H68V41H33V96Z')+box(52,12,39,34,5)+box(62,42,18,23,2)+
      box(50,60,44,12,3)+l('M33 18L96 4',8,R)+disc(100,5,9)+l('M26 88H103M44 98H91',5)+l('M39 80H111L118 86',5,R)+
      dot(23,32,5))),0,0.952],
  ['ephemeris','Ephemeris tables','Ephemeridentafeln',5,
    tr(2,3.5,g(-10,box(9,7,93,105,6)+l('M9 36H104M24 23H52M24 57H87M24 80H87M40 43V100M66 44V101',5)+dot(90,30,31)+
      disc(90,30,25)+p('M92 12Q76 40 104 39C95 61 54 28 92 12',W)+star(101,23,6))),0,0.88],
  ['field-rubbing','Meteorite rubbing','Durchreibung eines Meteoriten',2,
    tr(-6.5,-1.5,g(4,g(-9,box(9,14,78,100,6)+p('M23 68L29 37L52 26L73 46L61 78L37 83Z',W)+
      l('M35 44L45 37M31 56L56 38M31 67L62 47M40 72L55 61',4,R)+l('M24 96H52',5))+g(24,p('M76 4H107V76L91 109L76 76Z',W)+
      box(81,1,21,73,4)+p('M81 78L91 99L102 78Z')+l('M81 17H101M91 32V62',4),90,51)))],
  ['fossil-cast','Fossil cast','Fossilabguss',17,
    tr(1,-0.5,g(-11,p('M10 28L44 4L92 12L117 45L108 96L67 116L16 94L3 59Z')+
      l('M78 86C46 106 21 82 22 58C24 19 88 11 95 56C102 89 53 94 48 65C43 44 73 40 74 59Q75 69 65 66M33 34L52 49M60 26L61 46M82 34L71 49M95 60L83 61M82 80L75 73M22 59L45 60M34 84L51 75',4.6))),0,1.036],
  ['index-wheel','Index wheel','Registerrad',9,
    tr(0,-0.5,g(-8,disc(60,60,49)+rep(8,i=>g(45*i,box(47,1,26,21,5)))+dot(60,60,29)+disc(60,60,18)+dot(60,60,6)+
      rep(8,i=>g(45*i,l('M60 17V24',4.5))))),0,0.925],
  ['lunar-abacus','Lunar abacus','Mondabakus',4,
    g(-10,box(3,10,114,100,7)+box(12,19,96,82,2,W)+l('M11 34H110',4,R)+rep(3,i=>oval(22+18*i,34,7.5,11))+
      oval(94,34,7.5,11)+l('M11 60H110',4,R)+oval(22,60,7.5,11)+oval(76,60,7.5,11)+oval(94,60,7.5,11)+l('M11 86H110',4,R)+
      oval(22,86,7.5,11)+oval(40,86,7.5,11)+oval(76,86,7.5,11)+oval(94,86,7.5,11)+dot(94,34,3)),0,0.945],
  ['lunar-scrollcase','Lunar scroll case','Schriftrollenköcher vom Mond',18,
    tr(-1.5,1,g(5,g(32,p('M35 17H85V104Q60 120 35 104Z')+oval(60,16,25,11)+oval(60,16,14,5,W)+
      l('M33 18Q60 37 87 18M34 37Q60 51 86 37M34 88Q60 101 86 88',4)+p('M65 50C51 70 70 73 76 68C66 94 33 67 56 52Z',W)+
      l('M86 46Q118 64 84 87',5,R)))),0,1.176],
  ['margin-orbits','Margin calculations','Berechnungen am Seitenrand',11,
    tr(0.5,-1,g(-5,p('M4 13Q37 6 59 20Q84 7 115 14V105Q83 99 59 112Q35 99 4 105Z')+
      l('M59 20V111M17 33H42M17 46H46M17 59H35M17 72H44M17 85H28',4.8)+dot(87,61,14)+g(-32,oval(86,61,27,8,W)+
      oval(86,61,21,3.8),86,61)+star(76,34,7)+dot(99,86,3))),0,0.941],
  ['microfiche','Microfiche cassette','Mikrofiche-Kassette',22,
    tr(1,0,g(-12,box(3,9,114,84,7)+box(16,24,25,14,2,W)+box(16,43,25,14,2,W)+box(16,62,25,14,2,W)+box(47,24,25,14,2,W)+
      box(47,43,25,14,2,W)+box(47,62,25,14,2,W)+box(78,24,25,14,2,W)+box(78,43,25,14,2,W)+box(78,62,25,14,2,W)+
      star(59,50,7,R)+l('M12 101H106L115 91M24 111H95',6,R)+l('M7 84H26M97 84H113',3))),0,0.898],
  ['orbital-bookplate','Orbital bookplate','Exlibris mit Umlaufbahn',3,
    tr(5,-0.5,g(-10,box(15,5,90,111)+box(23,15,74,90,2,W)+box(29,21,62,78,1)+dot(60,54,18)+g(-22,oval(60,54,27,7,W)+
      oval(60,54,24,3.5),60,54)+star(80,33,6)+l('M42 84H78',5)+l('M7 12V110',5,R))),0,0.927],
  ['phonetic-chart','Phonetic chart','Lauttafel',6,
    tr(0,-1,g(-5,p('M2 25L40 9L80 25L118 9V96L80 112L40 96L2 112Z')+
      l('M40 9V97M80 24V112M12 39L29 32M13 85L29 78M91 37L107 30M91 80L107 73',4.6)+
      l('M12 61H20L25 52L31 66L39 59H47L53 38L60 86L67 51L73 67L82 57L93 59L99 50L105 60',4))),0,0.959],
  ['pinhole-reading','Pinhole reading','Lesen mit einer Lochblende',23,
    tr(-2,5,g(-6,p('M1 50Q28 40 60 57Q88 41 119 50V109Q86 99 60 115Q32 101 1 109Z')+
      l('M60 56V116M14 64L43 70M14 76L43 82M14 88L34 92M78 90L105 84',4.6)+p('M90 35L107 77L73 81Z',W)+
      g(-14,box(57,21,62,14,3)+dot(88,28,4),88,28)+star(82,5,13,R)+l('M65 13L55 4M101 12L107 3',4,R))),0,0.984],
  ['specimen-label','Specimen label','Probenetikett',7,
    tr(-0.5,-8,g(-23,p('M2 32Q2 26 9 26H77L109 60L77 96H9Q2 96 2 89Z')+dot(83,60,7)+
      l('M86 58C124 16 131 80 110 96',4.5,R)+l('M19 41V81M52 74Q57 54 67 45',4)+
      p('M54 68Q30 65 32 41Q57 45 54 68M52 78Q60 62 76 66L68 76Z',W))),0,0.924],
  ['star-atlas-fold','Folding star atlas','Faltbarer Sternatlas',10,
    tr(0.5,0.5,g(-12,p('M1 21L37 8L81 23L119 10V96L81 110L37 95L1 109Z')+
      l('M37 9V96M81 23V109M12 63L29 38L53 63L68 53L88 75L105 42',4.6)+dot(12,63,5)+dot(29,38,6)+dot(53,63,5)+dot(68,53,5)+
      dot(88,75,5)+star(105,42,11)+star(56,81,8))),0,0.878]
]]

'use strict'
const {R,W,p,l,dot,disc,oval,ring,box,g,tr,rep,star}=require('./primitives.cjs')
module.exports=['Creative studio','Kreativwerkstatt',[
  ['ruler','Set square','Geodreieck',21,
    p('M7 6H14L115 107V114H7Z')+p('M31 58V91H64Z',W)+rep(6,i=>tr(0,14*i,l(i%2?'M8 28H20':'M8 28H17',4.5))),-8],
  ['palette','Paint palette','Mischpalette',14,
    p('M14 83C-6 44 19 9 59 7C101 4 120 31 111 57C104 79 74 61 74 85C74 94 87 108 69 112Q33 119 14 83Z')+
    dot(43,75,12)+dot(26,48,8)+dot(43,29,8)+dot(68,25,8)+dot(91,40,8),-17],
  ['brush','Paintbrush','Pinsel',2,
    p('M38 61 58 81Q58 109 1 111Q13 105 13 89Q13 68 38 61ZM41 56 52 42 78 68 64 79ZM56 38 102 4Q109-1 116 5Q122 12 116 19L82 64Z')+
    l('M26 84Q27 79 33 77',4.5)+disc(98,97,9)+disc(83,111,4),-5],
  ['compass','Drafting compass','Zirkel',11,
    ring(60,25,13,9,R)+l('M60 4V10M53 39 22 103M67 39 98 103',10,R)+l('M22 103 16 115M98 103 104 115M22 62Q60 89 98 62',5,R)+
    box(56,65,8,21,4),12],
  ['layers','Layers','Ebenen',10,
    p('M1 38 60 8 119 38 60 67ZM1 60 17 52 60 74 103 52 119 60 60 89ZM1 82 17 74 60 96 103 74 119 82 60 112Z'),-6],
  ['bezier','Bézier curve','Bézierkurve',11,
    l('M12 92Q16 34 60 34Q104 34 108 92',9,R)+l('M10 34H110',5,R)+
    box(43,17,34,34,5,W)+box(47,21,26,26,4)+box(0,83,24,24,3)+box(96,83,24,24,3)+disc(11,34,9)+disc(109,34,9),-10],
  ['wand','Magic wand','Zauberstab',4,
    box(1,48,111,24,8)+box(81,53,25,14,4,W)+l('M76 48V72',5)+star(58,22,17,R)+star(90,16,9,R)+star(91,97,17,R)+star(118,84,7,R),-43],
  ['stamp','Stamp','Stempel',0,
    p('M38 70Q49 59 39 40A24 24 0 1 1 81 40Q71 59 82 70Z')+box(8,68,104,27,9)+box(13,100,94,12,4)+l('M48 30Q48 21 56 18',5),9],
  ['origami','Paper crane','Papierkranich',6,
    p('M0 39 20 24 53 64 38 70 17 33ZM31 3 82 66 58 63ZM87 63 72 44 108 17ZM39 75 58 68 81 71 52 106ZM60 106 88 71 122 57Z'),-6],
  ['swatches','Color swatches','Farbfächer',13,
    rep(3,i=>g(i*41,box(6,0,43,114,10,W)+box(10,4,35,106,7)+l('M10 30H45M10 56H45',5)+dot(27,92,6),27,92)),-4],
  ['scissors','Scissors','Schere',23,
    p('M5 5Q18 0 30 17L85 78 75 89ZM115 5Q102 0 90 17L35 78 45 89Z')+disc(60,60,12)+dot(60,60,5)+ring(30,93,17,10,R)+ring(90,93,17,10,R),14],
  ['roller','Paint roller','Farbroller',1,
    box(2,10,90,40,8)+l('M94 30H110Q116 30 116 36V55Q116 62 109 62H55Q48 62 48 69V77',6,R)+box(36,74,24,43,8)+
    l('M15 22H54',5)+dot(48,105,4)+p('M12 81Q12 76 21 62Q30 76 30 81A9 9 0 0 1 12 81Z'),-8],
  ['bead-wire','Bead wire orbit','Umlaufbahn aus Draht und Perlen',2,
    tr(2.5,0,g(6,g(-24,oval(60,60,56,35)+oval(60,60,52,31,W))+g(-24,disc(111,60,12)+dot(108,57,3.8))+
      g(-24,disc(96.062,84.042,12)+dot(93.062,81.042,3.8))+g(-24,disc(60,94,12)+dot(57,91,3.8))+
      g(-24,disc(23.938,84.042,12)+dot(20.938,81.042,3.8))+g(-24,disc(9,60,12)+dot(6,57,3.8))+g(-24,disc(23.938,35.958,12)+
      dot(20.938,32.958,3.8))+g(-24,disc(60,26,12)+dot(57,23,3.8))+g(-24,disc(96.062,35.958,12)+dot(93.062,32.958,3.8))+
      g(-24,l('M1 53Q-5 23 25 8',4,R)+box(21,3,14,9,3)))),0,0.992],
  ['compass-cut','Compass cut','Kreisschnitt mit dem Zirkel',23,
    tr(-8,8.5,g(-11,p('M56 19L72 25 30 88 16 96 17 81ZM68 25L81 18 105 85 97 108 88 89Z')+box(60,-12,14,36,4)+
      dot(67,25,22)+disc(67,25,17)+dot(67,25,7)+l('M34 48Q51 72 102 53M68 54V68',5,R)+l('M5 99Q55 122 115 106',5,R))),0,0.93],
  ['engraving-arm','Engraving arm','Gravurarm',11,
    tr(0,2.5,box(0,100,120,14,5)+box(8,57,24,46,3)+p('M12 43L46 8 68 8 102 42 89 56 57 32 28 63Z')+disc(21,53,18)+
      dot(21,53,8)+disc(57,18,17)+dot(57,18,7)+p('M83 47L99 39 106 48 94 82 88 91 83 77Z')+l('M86 56H102',4)+
      l('M63 84L70 90M103 90L109 82',4,R)+box(71,95,34,8,2)),0,0.925],
  ['fold-study','Sheet-metal fold study','Studie einer Blechfaltung',15,
    tr(-0.5,-9.5,g(-12,p('M0 37L43 12 70 41 97 24 123 61 85 89 61 73 31 94Z')+
      p('M0 50L30 102 60 83 85 99 120 74V86L84 114 60 97 29 117 0 63Z')+l('M43 20L64 45 32 65M71 45L93 78M32 65V84',4.5))),0,0.953],
  ['heat-seal','Heat-seal studio','Werkstatt für Heißversiegelung',4,
    tr(-1.5,1,g(-4,p('M6 82L58 69 115 82V102L61 118 6 102Z')+l('M7 83L61 99 114 84M61 100V116',4)+
      p('M8 31L61 14 114 30V53L61 69 8 53Z')+l('M9 33L61 48 113 31M61 49V66',4)+p('M46 1L58 0 73 5V29L61 33 46 28Z')+
      l('M19 54v25M105 54v25',6,R))),0,1.017],
  ['holograph-stencil','Holographic stencil','Holografische Schablone',1,
    tr(-4.5,-3.5,g(-7,p('M2 91L59 72 117 91 61 113Z')+p('M28 92L59 83 92 92 60 102Z',W)+
      p('M2 98L60 119 117 98V106L61 127 2 106Z')+p('M23 18L60 0 98 18 98 54 60 72 23 54Z')+
      l('M23 18L60 35 98 18M60 35V72',5)+star(60,17,11)+l('M24 64V77M96 64V77M60 79V91',4.5,R,'2 6'))),0,0.968],
  ['kiln-cones','Pyrometric cones','Segerkegel',6,
    tr(-3.5,0.5,g(-5,box(3,92,114,19,4)+p('M7 88L22 15 37 88ZM43 88L57 0 73 88ZM81 88Q99 49 81 20Q120 44 108 88Z')+
      l('M20 74L22 56M57 69V43M100 77Q103 61 99 56',4))),0,1.026],
  ['mesh-study','Expanded mesh study','Studie eines Streckgitters',2,
    tr(0,-1,g(-16,p('M6 16H114V106H6Z')+rep(4,i=>tr(19+27*i,39,p('M0-8L10 0 0 8-10 0Z',W)))+
      rep(4,i=>tr(19+27*i,61,p('M0-8L10 0 0 8-10 0Z',W)))+rep(4,i=>tr(19+27*i,83,p('M0-8L10 0 0 8-10 0Z',W)))+
      l('M18 24H102M18 98H102',3))),0,0.906],
  ['negative-space','Negative-space study','Studie zum Negativraum',8,
    tr(-0.5,1,p('M61 17C15-14-17 55 18 97Q36 117 62 103Q110 122 117 66Q123 14 95 11Q77 9 61 17Z')+
      p('M39 25Q36 57 42 68C48 85 72 85 78 68Q84 57 81 25Z',W)+p('M56 77V84Q56 90 41 92V96H79V92Q64 90 64 84V77Z',W)+
      l('M18 40Q22 28 33 26M104 79Q102 89 91 94',4)),0,0.922],
  ['paper-relief','Paper relief','Papierrelief',17,
    tr(-1,-1.5,g(-9,p('M0 37L69 1 123 43 51 84Z')+
      p('M0 46L51 91 123 50 123 61 50 102 0 58ZM0 66L50 109 123 68V79L50 121 0 77Z')+p('M25 39L67 17 97 41 54 65Z',W)+
      p('M40 40L65 26 82 41 55 56Z'))),0,0.898],
  ['regolith-glaze','Regolith glaze','Glasur aus Regolith',6,
    tr(-2,2,g(-5,p('M34 15Q43 48 26 60C1 86 26 110 38 116H82C103 108 116 79 94 60Q77 48 86 15Z')+box(27,0,66,11,4)+
      l('M35 39Q50 29 63 40Q73 48 84 39M27 72Q43 53 60 72Q73 88 94 69M39 103H81',5)+dot(51,85,5)+dot(84,58,4))),0,0.975],
  ['screen-print','Screen printing','Siebdruck',6,
    tr(-1.5,5.5,g(-8,box(1,34,118,74,7)+box(11,44,98,54,3,W)+star(63,73,20,R)+g(16,box(15,26,84,12,4,W)+
      box(19,15,76,15,4)+box(31,4,52,17,5)+box(48,-6,19,19,4),60,24))),0,0.952],
  ['surface-transfer','Surface transfer','Übertragung auf eine Oberfläche',11,
    tr(0,2,g(-8,p('M4 23L61 4 116 23 57 42Z')+star(61,23,14)+p('M4 92L61 73 116 92 57 111Z')+star(61,92,14)+
      tr(19,0,l('M0 37V72M-10 62L0 72 10 62',5,R))+tr(99,0,l('M0 37V72M-10 62L0 72 10 62',5,R))))],
  ['vacuum-kiln','Vacuum kiln','Vakuumbrennofen',6,
    tr(-1,4,g(-5,box(5,35,110,71,10)+box(15,45,71,51,7,W)+box(20,50,61,41,4)+p('M30 70H71Q54 98 30 70Z',W)+
      l('M35 62H67',4)+dot(100,56,6)+dot(100,75,5)+box(15,104,17,10,3)+box(88,104,17,10,3)+l('M25 35V12H46M83 35V27',7,R)+
      disc(83,13,16)+l('M83 14L90 7',4))),0,0.959],
  ['wire-maquette','Wire maquette','Drahtmodell',20,
    tr(-3.5,0.5,g(-11,l('M8 77L60 5 113 77 60 114 8 77 60 57 113 77M60 5V57',6,R)+l('M60 57V113',5,R)+
      tr(8,77,disc(0,0,10)+dot(0,0,4))+tr(60,5,disc(0,0,10)+dot(0,0,4))+tr(113,77,disc(0,0,10)+dot(0,0,4))+
      tr(60,114,disc(0,0,10)+dot(0,0,4))+tr(60,57,disc(0,0,10)+dot(0,0,4)))),0,0.976]
]]

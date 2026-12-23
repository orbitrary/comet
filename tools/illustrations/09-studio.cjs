'use strict'
const {R,W,A,I,S,p,l,dot,disc,oval,ring,box,g,tr,rep,star,gear,sun}=require('./primitives.cjs')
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
    l('M15 22H54',5)+dot(48,105,4)+p('M12 81Q12 76 21 62Q30 76 30 81A9 9 0 0 1 12 81Z'),-8]
]]

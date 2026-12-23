'use strict'
const {R,W,A,I,S,p,l,dot,disc,oval,ring,box,g,tr,rep,star,gear,sun}=require('./primitives.cjs')
module.exports=['Image and sound','Bild und Ton',[
  ['camera','Camera','Kamera',10,
    box(4,28,112,77,11)+p('M28 34 39 15H81L92 34Z')+box(11,20,13,7,2)+ring(60,66,27,6)+dot(60,66,13)+l('M88 40H102',5)+dot(51,57,4,R),-8],
  ['video','Video camera','Videokamera',18,
    box(5,31,76,61,12)+p('M86 46 115 30V93L86 77Z')+box(12,21,30,6,3)+p('M34 46 58 61 34 77Z',W)],
  ['headphones','Headphones','Kopfhörer',9,
    l('M11 70V58A49 49 0 0 1 109 58V70',10,R)+box(5,60,31,47,10)+box(84,60,31,47,10)+l('M21 62V105M99 62V105',4)+l('M46 76V90M60 63V103M74 76V90',6,R),-11],
  ['microphone','Microphone','Mikrofon',4,
    box(34,3,52,75,25)+l('M23 51A37 37 0 0 0 97 51M60 88V114M41 114H79',7,R)+l('M36 28H50M36 41H50M36 54H50M84 28H70M84 41H70M84 54H70',4),12],
  ['record','Vinyl record','Schallplatte',7,
    disc()+dot(60,60,19)+dot(60,60,5,R)+l('M19 60Q21 23 60 19M29 60Q31 32 60 29M60 101Q97 97 101 60M60 91Q90 90 91 60',3)],
  ['melody','Melody','Melodie',0,
    p('M30 90V16L105 7V78H96V33L39 40V90Z')+oval(21,92,18,14)+oval(87,80,18,14)+star(64,58,12,R)+star(53,91,7,R),-10],
  ['radio','Transistor radio','Transistorradio',16,
    box(6,35,108,71,10)+l('M20 33 93 6',5,R)+dot(95,5,4,R)+box(15,46,90,8,2,W)+box(70,44,5,13,2)+
    ring(89,80,12,5)+dot(89,80,3)+rep(3,i=>l('M21 '+(68+i*10)+'H61',5)),-5],
  ['slate','Clapperboard','Filmklappe',11,
    box(9,44,102,64,7)+box(9,44,102,11,0)+g(-15,box(9,23,102,16,2)+l('M18 22 33 40M44 22 59 40 M70 22 85 40M96 22 111 40',5),9,39)+
    l('M10 60H111M19 60 32 43M45 60 58 43M71 60 84 43M97 60 110 43',5)+p('M51 71 74 85 51 98Z',W),-4],
  ['gamepad','Game controller','Spielcontroller',13,
    p('M23 23Q44 19 54 28H66Q78 19 97 23C116 29 128 103 104 101Q93 100 79 82H41Q27 100 16 101C-8 103 4 29 23 23Z')+
    l('M20 53H46M33 40V66',7)+dot(80,60,5)+dot(95,46,5)+dot(53,69,3.5)+dot(65,69,3.5),-10],
  ['reel','Film reel','Filmrolle',6,
    disc(56,58,50)+rep(5,i=>g(72*i,dot(56,28,12),56,58))+dot(56,58,5)+l('M56 105H118',6,R)],
  ['print','Photo print','Fotodruck',2,
    box(13,5,94,110,5)+box(22,16,76,72,3,W)+p('M26 84 48 44 66 64 79 50 94 84Z')+dot(75,34,10,R)+star(42,32,6,R)+dot(60,101,4),11],
  ['speaker','Speaker','Lautsprecher',17,
    box(23,3,74,114,10)+dot(60,29,13)+dot(60,29,6,R)+ring(60,79,24,5)+dot(60,79,9)+l('M12 38Q0 60 12 82M108 38Q120 60 108 82',5,R),7]
]]


'use strict'
const {R,W,A,I,S,p,l,dot,disc,oval,ring,box,g,tr,rep,star,gear,sun}=require('./primitives.cjs')
module.exports=['Nature and weather','Natur und Wetter',[
  ['rain','Rain','Regen',3,
    p('M26 76A23 23 0 0 1 25 30A35 35 0 0 1 92 25A26 26 0 0 1 91 76Z')+
    rep(4,i=>tr(23*i,0,l(i%2?'M26 88 20 103':'M26 88 16 114',7,R)))+star(36,43,12)],
  ['rainbow','Rainbow','Regenbogen',23,
    rep(4,i=>l('M'+(6+13*i)+' 86a'+(54-13*i)+' '+(54-13*i)+' 0 1 1 '+(108-26*i)+' 0',9,R))+
    star(15,32,12,R)+star(94,18,8,R),-9],
  ['bolt','Thunderstorm','Gewitter',10,
    p('M61 3H99L73 46H107L37 119 50 71H15Z')+l('M10 24 24 36M14 54 3 52M100 88 113 99M91 102 95 114',5,R),-7],
  ['temperature','Temperature','Temperatur',5,
    box(21,3,36,95,18)+disc(39,87,29)+box(29,11,20,78,10,W)+dot(39,87,21)+
    l('M39 86V43',9,R)+disc(39,87,13)+l('M66 21H94M66 36H81M66 51H94',6,R)+sun(91,86,11),6],
  ['snow','Snow crystal','Schneekristall',0,
    rep(6,i=>g(i*60,l('M60 4V60M45 15 60 30 75 15M48 33 60 44 72 33',6,R)))+disc(60,60,15)+dot(60,60,7),7],
  ['wind','Wind','Wind',23,
    l('M12 48H62A17 17 0 1 0 46 25M27 64H99A16 16 0 1 0 83 48M5 80H68A14 14 0 1 1 54 97',9,R),-9],
  ['flower','Blossom','Blüte',22,
    rep(7,i=>g(i*360/7,oval(60,28,15,24)))+dot(60,60,24)+disc(60,60,18)+star(60,60,10)],
  ['sprout','Seedling','Keimling',1,
    p('M55 75Q-1 75 5 19Q58 19 55 75ZM62 56Q61 2 117 5Q112 61 62 56Z')+
    l('M43 69 60 88V107M60 90Q60 57 77 43M16 109Q60 101 104 109',7,R)],
  ['leaf','Leaf','Blatt',19,
    p('M21 98C-9 13 62 37 108 2C113 83 80 121 21 98Z')+l('M20 98 83 38M42 77 43 54M42 77 71 77M60 60 61 42',5)+
    l('M6 112 24 94',6,R),4],
  ['cactus','Cactus','Kaktus',17,
    box(45,5,30,108,15)+l('M14 34V51Q14 70 35 70H48M106 47V66Q106 87 85 87H66',21,R)+
    l('M14 113H106',6,R)+l('M59 20V43M59 55V64M14 37V47M106 48V57',4.5)],
  ['butterfly','Butterfly','Schmetterling',7,
    p('M51 53C12-2-26 28 20 63C-17 97 25 123 51 76ZM69 53C108-2 146 28 100 63C137 97 95 123 69 76Z')+
    l('M60 43Q60 23 43 12M60 43Q60 23 77 12',5,R)+box(55,40,10,47,5)+dot(25,41,7)+dot(95,41,7)+dot(27,85,5)+dot(93,85,5),-11],
  ['shell','Seashell','Muschel',4,
    p('M41 100 6 59Q-4 42 13 33Q14 17 32 19Q42 2 60 11Q78 2 88 19Q106 17 107 33Q124 42 114 59L79 100 87 111H33Z')+
    l('M21 42 43 81M38 27 51 81M60 19V81M82 27 69 81M99 42 77 81',4.5),12]
]]

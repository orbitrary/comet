'use strict'
const {R,W,p,l,dot,disc,oval,ring,box,g,tr,rep,star,gear,sun}=require('./primitives.cjs')
module.exports=['After hours','Nach Feierabend',[
 ['controller','Arcade cabinet','Spielautomat',19,
   p('M17 7H103V22L94 51 108 65V79H96V112H23V78H14V66L24 52 15 24Z')+
   box(29,20,62,33,5,W)+star(60,37,12,R)+l('M31 68H45M38 61V75M42 93H78',4)+dot(82,65,4)+dot(70,71,4),-6],
 ['ukulele','Ukulele','Ukulele',4,
   p('M48 54Q19 37 11 67Q-7 110 30 116C60 125 71 94 63 77C103 80 82 22 48 54ZM59 51 93 12 105 27 70 63Z')+
   g(45,box(89,2,22,32,5),100,18)+dot(50,72,12)+l('M20 88 34 102M51 71 99 18',4),-7],
 ['ball','Basketball','Basketball',16,
   disc()+l('M9 61H111M60 10V110M27 21Q59 58 26 99M94 21Q62 61 94 99',5),29],
 ['cinema','Cinema seats','Kinosessel',20,
   box(19,12,82,66,21)+box(5,54,110,41,12)+l('M19 54V84M101 54V84M18 68H102',5)+box(22,96,12,15,3)+box(86,96,12,15,3)+star(60,38,19)],
 ['treat','Ice cream cone','Eiswaffel',9,
   p('M25 51H95L60 118Z')+disc(60,35,33)+l('M26 53H94M36 65 65 98M56 59 78 85M43 85 68 59M53 98 85 61M40 31Q45 18 58 16',5),20],
 ['puzzle','Puzzle piece','Puzzleteil',18,
   p('M9 30H36V26A15 15 0 1 1 60 26V30H90V57A15 15 0 1 1 90 81V110H59A16 16 0 1 0 35 110H9V77A15 15 0 1 0 9 53Z')+star(54,58,14),-19]
]]

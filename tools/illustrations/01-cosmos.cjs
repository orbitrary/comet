'use strict'
const {R,W,A,I,S,p,l,dot,disc,oval,ring,box,g,tr,rep,star,gear,sun}=require('./primitives.cjs')
module.exports=['Celestial objects','Himmelskörper',[
  ['saturn','Ringed planet','Ringplanet',6,
    disc(60,60,43)+l('M15 48C-30 81 156 78 105 48',16,W)+l('M15 48C-30 81 156 78 105 48',7,R)+l('M43 32Q53 26 65 27',4),-25],
  ['lunar','Crescent moon','Sichelmond',9,
    p('M74 8A53 53 0 1 0 110 86A49 49 0 0 1 74 8Z')+star(86,44,21,R)+dot(59,60,4,R)+l('M23 70Q26 86 43 94',4)],
  ['meteor','Shooting star','Sternschnuppe',7,
    p('M14 54 115 3 65 107A36 36 0 1 1 14 54Z')+disc(34,84,21,W)+star(34,84,14,R)+l('M42 61 84 32M57 77 71 56',5)+l('M3 43 57 16M80 105 107 49',5,R),2],
  ['whirlpool','Spiral galaxy','Spiralgalaxie',1,
    rep(3,i=>g(120*i,p('M63 60C68 32 35 25 6 46C34 1 91 8 81 56Q79 67 63 60Z')))+disc(60,60,24)+ring(60,60,15,5)+dot(60,60,6),-10,1.08],
  ['eclipse','Solar eclipse','Sonnenfinsternis',0,
    sun(60,60,40)+disc(60,60,31,W)+disc(66,56,29)+star(35,81,13)],
  ['craters','Craters','Kraterlandschaft',5,
    disc()+dot(40,42,18)+dot(46,45,14,R)+ring(73,75,15,6)+dot(90,41,7)+dot(29,73,6)+dot(47,89,4)+dot(69,29,4),-12],
  ['constellation','Constellation','Sternbild',16,
    disc()+l('M26 70 46 37 64 58 89 43 81 79 58 91 64 58',3)+dot(26,70,6)+dot(46,37,5)+star(64,58,14)+dot(89,43,6)+dot(81,79,4)+dot(58,91,5)],
  ['asteroid','Asteroid belt','Asteroidengürtel',3,
    p('M39 15 74 19 95 43 89 81 62 100 30 88 8 54 16 31Z')+l('M39 18 42 46 11 54M42 46 65 69 92 44M65 69 61 97',5)+p('M78 4 94 0 108 18 96 24Z M93 92 107 73 118 91 109 105 91 105ZM6 87 21 93 16 104 3 101Z'),7],
  ['orrery','Planetary orbits','Planetenbahnen',8,
    disc()+ring(60,60,36,3.8)+ring(60,60,21,3.8)+dot(60,60,11)+dot(80,30,10,R)+dot(80,30,7)+dot(39,60,7)+dot(75,93,4)],
  ['black-hole','Black hole','Schwarzes Loch',13,
    disc(60,54,39)+l('M1 60H20A40 40 0 0 0 100 60H119',10,W)+p('M0 67Q18 53 38 59H82Q102 53 120 67Q96 62 90 81C80 102 40 102 30 81Q24 62 0 67Z')+l('M30 50A31 31 0 0 1 81 30',4)+l('M18 61H102M33 72Q60 82 87 72',4),-12],
  ['binary','Binary stars','Doppelstern',2,
    disc(41,63,38)+star(37,61,23)+ring(87,41,27,10)+disc(87,41,25)+star(87,41,17)+l('M20 107Q59 127 92 91',4,R)+dot(96,87,5,R),-12],
  ['aurora','Northern lights','Polarlicht',18,
    disc()+l('M14 59Q37 27 59 51T105 46M21 71Q38 46 58 65T98 63',5)+p('M21 90 39 73 53 86 70 77 93 98 57 93 43 100Z',W)+star(64,30,9)]
]]


'use strict'
const {R,W,A,I,S,p,l,dot,disc,oval,ring,box,g,tr,rep,star,gear,sun}=require('./primitives.cjs')
module.exports=['Landscapes and routes','Landschaften und Wege',[
  ['ridge','Mountain ridge','Gipfelgrat',15,
    p('M2 101 47 17 75 66 90 43 122 101Z')+disc(84,26,13)+p('M31 55 47 26 63 55 49 48 44 57 40 49Z',W)+l('M77 67 57 102',5)+p('M80 68 90 51 99 68 91 64 87 69Z',W)],
  ['lighthouse','Lighthouse','Leuchtturm',8,
    p('M34 34 60 14 86 34Z M43 38H77V57H43Z M43 67H77L85 104H35Z')+l('M35 61H85M22 108H98M60 17V8',6,R)+box(53,42,14,16,2,W)+
    p('M6 35 36 45V49L6 55Z M114 35 84 45V49L114 55Z')+l('M38 85 80 74',7)+box(54,91,12,14,5,W)],
  ['forest','Pine forest','Kiefernwald',8,
    p('M36 17 7 70H19L1 97H72L52 70H64Z')+box(31,83,10,26,1)+p('M76 4 43 61H54L34 97H114L97 61H109Z')+l('M76 2 43 61H54L34 97',6)+box(71,95,10,15,2)+star(102,18,8,R)],
  ['sailboat','Sailboat','Segelboot',2,
    p('M55 8V77H10Q33 49 55 8Z M64 17Q99 32 111 75H64Q82 51 64 17Z M4 82H115L102 100H22Z')+l('M9 110Q18 104 26 110T43 110T60 110T77 110T94 110T111 110',5,R)],
  ['surf','Breaking wave','Brandung',23,
    p('M2 99C21 90 28 79 35 58C49 13 99 0 119 51C80 23 62 77 104 89L118 99Z')+l('M39 87Q45 80 49 68T64 44M59 85Q60 76 63 72',5)+l('M26 109H96',4,R)+dot(104,66,5,R)+dot(93,56,3,R)],
  ['map','Map','Landkarte',2,
    p('M6 27 38 11V93L6 109Z M43 11 77 27V109L43 93Z M82 27 114 11V93L82 109Z')+l('M17 81Q20 62 34 63C75 67 40 94 61 95Q85 95 94 55',4,W,'1 8')+l('M90 38 104 52M104 38 90 52',5),-7],
  ['camp','Stargazing tent','Sternenzelt',12,
    p('M4 99 60 18 116 99Z')+l('M48 4 87 60M72 4 33 60M2 101H118',6,R)+p('M57 37 26 99H57ZM63 46 92 99H63Z',W)+star(24,22,10,R)+dot(99,28,5,R)+l('M60 18V32',4)],
  ['bridge','Suspension bridge','Hängebrücke',0,
    l('M2 88H118M25 29V105M95 29V105',7,R)+l('M2 72Q24 62 25 35C39 82 81 82 95 35Q96 63 118 72',5,R)+
    l('M12 69V88M38 58V88M52 69V88M68 69V88M82 58V88M108 69V88',4,R)+disc(60,27,15)],
  ['crossroads','Signpost','Wegweiser',19,
    box(54,5,12,109,4)+p('M23 17H96L114 33L96 49H23Z M97 56H24L6 72L24 88H97Z')+l('M54 52H66M54 13H66',4)+l('M35 33H89M84 26 91 33 84 40M84 72H31M38 65 31 72 38 79',4)+l('M34 114H86',6,R),-7],
  ['volcano','Volcano','Vulkan',2,
    p('M4 106 31 80 45 45H75L90 76L116 106Z')+l('M46 51 52 63 62 56 73 70 77 54M62 57 58 79 67 91',5)+
    l('M54 34 43 19M66 33Q66 20 78 13M34 35 27 29M85 34 98 21',5,R)+dot(61,10,4,R)+dot(97,48,3,R)+dot(20,14,3,R)],
  ['iceberg','Iceberg','Eisberg',4,
    p('M11 63 31 31 48 35 67 3 111 63Z M11 75H111L85 103L76 96 53 118Z')+p('M32 34 35 58 47 39 38 38Z M68 12 53 53 75 47 83 59 101 59Z',W)+
    l('M4 69H116',4,R)+p('M34 75 53 110 64 76 74 91 93 76Z',W)],
  ['trail','Winding road','Serpentinen',5,
    disc()+p('M10 55 31 36 49 48 69 27 110 58 87 49 71 42 48 57 31 50Z M17 91Q26 77 59 76C91 75 65 62 48 68Q60 60 79 68C99 79 68 82 53 86Q41 89 51 109Q32 106 17 91Z',W)+star(42,27,8)]
]]


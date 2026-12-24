'use strict'
const {R,W,I,p,l,dot,disc,oval,ring,box,g,tr,rep,star}=require('./primitives.cjs')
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
   p('M9 30H36V26A15 15 0 1 1 60 26V30H90V57A15 15 0 1 1 90 81V110H59A16 16 0 1 0 35 110H9V77A15 15 0 1 0 9 53Z')+star(54,58,14),-19],
  ['constellation-darts','Constellation darts','Darts mit Sternbildern',19,
    tr(-3.5,6.5,g(4,disc(53,66,47)+ring(53,66,35,3.8)+dot(53,66,10)+l('M53 66L94 25',13)+l('M53 66L96 23',5,R)+
      p('M78 11L98-9V14L119 14 99 34 78 34Z')+star(31,53,7)+star(46,86,7)+dot(73,75,4)+l('M31 53L46 86 73 75',2.5))),0,1.017],
  ['crater-bowling','Crater bowling','Bowling im Krater',2,
    tr(2.5,-1,g(-7,g(14,tr(102,62,p('M-16 46Q-22 30-13 12Q-5-3-9-24C-14-52 14-52 9-24Q5-3 13 12Q22 30 16 46Z')+
      l('M-9-15H9M-9-6H9',4)),102,62)+tr(53,44,p('M-16 46Q-22 30-13 12Q-5-3-9-24C-14-52 14-52 9-24Q5-3 13 12Q22 30 16 46Z')+
      l('M-9-15H9M-9-6H9',4))+dot(33,81,38)+disc(33,81,33)+dot(21,72,5)+dot(38,66,5)+dot(34,83,5)+
      l('M54 91Q52 99 43 102',3.5))),0,1.016],
  ['dome-badminton','Dome badminton','Badminton unter der Kuppel',16,
    tr(-3,8.5,g(-3,g(-37,oval(35,38,34,41)+l('M12 38H58M17 25H53M17 51H53M35 10V66M22 16V60M48 16V60',3.8)+
      box(31,74,8,27,4)+box(27,92,16,36,5),35,38)+g(28,p('M79 0Q101-6 122 0L110 40H91Z')+l('M92 6L97 26M109 6L104 26',4)+
      p('M91 44H110C110 60 91 60 91 44Z'),100,26))),0,0.939],
  ['light-painting','Long-exposure light painting','Lichtmalerei mit Langzeitbelichtung',11,
    tr(-2.5,5.5,g(-8,l('M99 24C76-8 9 2 9 44C9 102 82 96 82 56C82 26 44 26 44 49',7,R)+star(44,53,15,R)+
      g(24,box(90,65,21,49,6)+box(86,54,29,13,3)+p('M85 50L76 30H124L115 50Z')+l('M89 67H111M100 78V87',4),100,39))),0,1.008],
  ['meteor-checkers','Meteor checkers','Damespiel mit Meteoren',2,
    g(-12,box(9,9,102,102)+box(16,16,22,22,0,W)+box(38,16,22,22,0)+box(60,16,22,22,0,W)+box(82,16,22,22,0)+
      box(16,38,22,22,0)+box(38,38,22,22,0,W)+box(60,38,22,22,0)+box(82,38,22,22,0,W)+box(16,60,22,22,0,W)+
      box(38,60,22,22,0)+box(60,60,22,22,0,W)+box(82,60,22,22,0)+box(16,82,22,22,0)+box(38,82,22,22,0,W)+box(60,82,22,22,0)+
      box(82,82,22,22,0,W)+tr(38,16,dot(11,11,8)+disc(11,11,4))+tr(82,60,dot(11,11,8)+disc(11,11,4))+tr(60,82,dot(11,11,8)+
      disc(11,11,4))+star(27,71,9,R)),0,1.008],
  ['modular-dominoes','Habitat dominoes','Domino im Habitat',1,
    tr(-12,-2,tr(101,1,g(27,box(0,0,50,94)+l('M1 47H49',4)+dot(14,15,5)+dot(36,31,5)+dot(14,63,5)+dot(36,79,5)+
      dot(25,71,5),0,0))+g(-13,box(10,13,60,104,11,W)+tr(15,18,box(0,0,50,94)+l('M1 47H49',4)+dot(25,24,6)+dot(14,61,5)+
      dot(36,61,5)+dot(14,81,5)+dot(36,81,5)),40,65)),0,0.803],
  ['moon-kite','Moon kite','Flugdrachen auf dem Mond',2,
    tr(3.5,-1,g(13,p('M68 4L113 29 71 85 23 30Z')+l('M69 11L71 76M31 30L106 29',4)+star(50,43,9)+
      l('M71 83Q70 108 48 109Q16 110 9 80',5,R)+p('M51 99V119L25 99V119ZM2 70L25 82 0 92Z'))),0,1.016],
  ['moon-paddle','Tidal paddle board','Paddelbrett in der Gezeitenströmung',0,
    tr(0.5,1.5,g(36,p('M48 3Q60-12 72 3Q86 22 86 60L80 108Q60 117 40 108L34 60Q34 22 48 3Z')+
      l('M46 35V91M74 35V91M47 24H73',4)+star(60,63,11))+g(-35,l('M60 4V108',17)+l('M48 3H72M60 3V86',7,R)+
      p('M46 86Q60 70 74 86L78 114Q60 120 42 114Z'))),0,1.135],
  ['moon-sandcastle','Lunar sandcastle','Sandburg auf dem Mond',6,
    tr(-6,2.5,g(-5,p('M8 32H20V41H29V32H41V41H50V32H62V52L56 61 67 98 7 105 14 60 8 52Z')+
      p('M64 49H75V57H84V49H95V57H104V49H115V66L109 72 117 104 60 104 71 73 64 66Z')+
      p('M0 109L14 95 25 99 81 90 106 94 124 109Z')+l('M18 57H53M73 71H104M91 82V88',4)+box(26,69,18,36,9,W)+
      box(26,86,18,20,1,W)+l('M35 36V0',4,R)+p('M35 0L71 8 35 19Z')))],
  ['observatory-picnic','Observatory picnic','Picknick an der Sternwarte',11,
    tr(5.5,2.5,g(-6,p('M80 10H97V33L106 48V103H71V48L80 33Z')+box(78,2,21,10,3)+l('M78 23h21M85 56h18',4)+
      l('M13 57Q42-13 80 57',8,R)+box(-1,53,98,22,6,W)+p('M4 71H94L84 111H14Z',W)+box(5,60,86,9,4)+
      p('M10 73H87L77 108H20Z')+l('M30 80L33 100M49 80V100M68 80L65 100',4.5)))],
  ['orbital-marionette','Orbital marionette','Marionette in der Umlaufbahn',11,
    tr(9,3.5,g(-10,l('M15 9H100M45-1L70 20',7,R)+l('M21 11V54M94 11V54',3,I)+disc(58,37,15)+box(47,32,22,8,4,W)+
      box(40,56,36,27)+star(58,70,8)+l('M43 62L29 69 20 53M73 62L88 67 95 53M49 80L38 94 14 91M65 82L78 94 67 111',9,R)+
      disc(20,54,6)+disc(95,54,6))),0,1.096],
  ['paper-plane-ring','Paper-glider hoops','Zielringe für Papierflieger',12,
    tr(2.5,0,g(8,ring(62,60,46,8,R)+p('M-6 79L117 8 53 91 39 88 22 106 14 84Z',W)+
      p('M0 77L105 19 51 86 36 80 23 94 18 82Z')+p('M17 82L98 25 31 79 22 96Z',W)+p('M30 84L36 79 40 81 27 96Z'))),0,0.924],
  ['radio-club','Habitat radio club','Funkclub im Habitat',19,
    tr(-9,3.5,g(-5,box(3,34,80,61,9)+l('M15 37L77 1',5,R)+box(13,46,37,35,7,W)+l('M19 53h24',4,R)+l('M19 63h24',4,R)+
      l('M19 73h24',4,R)+dot(66,55,8)+dot(66,74,5)+l('M52 93C54 126 116 122 111 88',5,R)+box(95,27,31,43,14)+
      l('M96 42h15M96 54h15',4)+l('M87 55Q87 78 109 78Q134 78 134 55M110 78V88',5,R))),0,0.97],
  ['shadow-screen','Station shadow theatre','Schattentheater auf der Station',19,
    tr(0,-5,g(5,box(0,14,120,87,9)+box(8,22,104,70,4,W)+
      p('M16 93Q24 78 40 74L49 63C11 37 32 19 57 56C41 14 73 17 71 56Q91 55 95 73Q99 82 88 82H76L83 93Z')+dot(78,68,4)+
      star(20,46,8,R)+l('M22 99L15 113M98 99L105 113',7,R))),0,0.937],
  ['sleeping-bag-race','Sleeping-bag race','Schlafsackrennen',23,
    tr(4,-7.5,g(14,tr(4,22,box(0,0,47,94,22)+oval(23,21,15,13,W)+l('M10 48H37M10 63H37M14 78H33',4))+
      tr(60,1,box(0,0,47,94,22)+oval(23,21,15,13,W)+l('M10 48H37M10 63H37M14 78H33',4))+
      l('M70 100v11M83 101v20M96 99v9',4,R))),0,1.059],
  ['solitaire-pegboard','Peg solitaire','Stecksolitär',6,
    tr(0,3,g(-7,disc(60,60,56)+rep(3,i=>dot(43+17*i,26,5.5))+rep(5,i=>dot(26+17*i,43,5.5))+dot(26,60,5.5)+dot(43,60,5.5)+
      ring(60,60,6,3)+dot(77,60,5.5)+dot(94,60,5.5)+rep(5,i=>dot(26+17*i,77,5.5))+rep(3,i=>dot(43+17*i,94,5.5))+
      g(41,l('M61 18V58',15)+l('M61 18V58',8,R)+dot(61,5,17)+disc(61,5,12)))),0,0.949],
  ['starboard-crochet','Starboard crochet','Häkeln an Steuerbord',2,
    tr(-4,5,l('M42 70L99 8Q110-4 114 7Q117 15 105 19',7,R)+disc(49,67,45)+
      l('M9 61Q33 40 65 34M8 76Q41 44 80 44M17 90Q50 56 89 56M44 74L68 99M34 85L57 106M62 64L81 88',4)+
      l('M82 97Q99 108 106 85Q111 71 122 72',5,R)),0,1.008],
  ['stargazing-quilt','Stargazing quilt','Decke zur Sternbeobachtung',1,
    tr(0,-1,g(-9,p('M5 22C43 44 67-6 115 15V99C67 78 43 128 5 106Z')+star(43,72,20)+star(76,49,15)+dot(89,70,5)+
      l('M14 35C51 49 67 10 106 22V87C67 74 50 112 14 99Z',3.5,W,'5 7'))),0,0.983],
  ['telescope-social','Telescope social','Treffen am Teleskop',6,
    tr(4,0,g(-3,g(-30,box(21,22,66,35,5)+box(91,16,13,47,4)+box(7,28,10,23,3)+box(-4,34,8,11,2)+l('M37 32H71',4),58,41)+
      l('M57 55L36 119M57 55L79 119M57 55V99',6,R)+disc(7,87,9)+box(-8,100,30,19)+disc(101,82,10)+box(86,95,30,20))),0,0.968],
  ['yoyo-docking','Yo-yo docking','Andocken mit dem Jo-Jo',10,
    tr(-3,1.5,g(-20,oval(43,71,37,44)+oval(71,71,44,49,W)+oval(71,71,39,44)+ring(71,71,22)+dot(71,71,6)+
      l('M18 44Q14 2 59 0C92-1 84 19 68 13Q60 10 64 1',5,R))),0,0.983],
  ['zero-g-juggle','Zero-gravity juggling','Jonglieren in Schwerelosigkeit',23,
    tr(0,9.5,g(8,p('M0 61Q2 54 9 59L24 72 43 70Q55 71 50 81L35 95V110H8V92L0 77Z')+
      p('M120 45Q118 38 111 43L97 56 79 54Q67 55 72 65L86 79V94H113V76L120 61Z')+l('M8 95H35M86 79H113',4)+disc(26,43,16)+
      disc(55,10,15)+disc(96,26,15)+star(26,43,9)+star(96,26,8))),0,1.024]
]]

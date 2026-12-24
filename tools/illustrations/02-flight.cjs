'use strict'
const {R,W,p,l,dot,disc,oval,ring,box,g,tr,rep,star}=require('./primitives.cjs')
module.exports=['Spaceflight','Raumfahrt',[
  ['rocket','Rocket launch','Raketenstart',12,
    p('M60 0C87 19 90 60 74 91H46C30 60 33 19 60 0Z M38 46L20 72V100L46 84Z M82 46 100 72V100L74 84Z')+
    l('M37 50Q39 68 45 83M83 50Q81 68 75 83M42 25H78',4)+dot(60,48,13)+dot(60,48,7,R)+p('M49 96H71Q69 108 60 118Q51 108 49 96Z'),32],
  ['satellite','Satellite','Satellit',5,
    box(42,40,36,45,5)+box(0,43,37,39,4)+box(83,43,37,39,4)+l('M18 45V80M102 45V80M3 62H34M86 62H117',3)+
    p('M35 10A25 25 0 0 0 85 10Z M47 90H73L80 102H40Z')+l('M60 10V1M44 21Q60 31 76 21',4)+dot(60,2,4.5,R)+l('M60 8V2',4,R)+l('M50 70H70',4),-25],
  ['dome','Observatory','Sternwarte',21,
    p('M11 68A49 49 0 1 1 109 68Z')+l('M37 18Q82 20 80 68M65 16Q105 25 103 68',4)+l('M86 46 106 23',13,W)+l('M86 46 106 23',6,R)+l('M100 18 112 28',7,R)+
    p('M17 73H103V102H110V111H10V102H17Z')+box(31,83,12,16,2,W)+box(54,83,12,16,2,W)+box(77,83,12,16,2,W)],
  ['array','Radio telescope','Radioteleskop',14,
    p('M10 15 101 74C37 101-3 72 10 15Z')+l('M25 47Q35 66 64 68',5)+
    l('M57 43 77 13',6,R)+dot(77,13,7,R)+l('M93 9Q105 15 106 28M90 20Q95 22 96 28',4,R)+p('M46 81 30 110H91L76 81Z')+l('M21 111H98',7,R)],
  ['capsule','Return to Earth','Rückkehr zur Erde',11,
    p('M10 51Q17-17 84 7Q107 18 110 51Q92 37 78 51Q60 37 42 51Q26 37 10 51Z')+l('M38 43Q38 18 60 4Q81 17 81 43',4)+
    l('M14 55 48 86M42 55 54 84M106 55 72 86M78 55 66 84',3,R)+p('M41 109 49 84H71L79 109Q60 119 41 109Z')+dot(60,97,5),11],
  ['visor','Space helmet','Raumhelm',11,
    box(7,51,106,32,8)+disc(60,54,46)+box(31,91,58,18,6)+l('M32 96Q60 89 88 96',4)+box(23,30,74,49,21,W)+box(30,37,60,35,16)+
    l('M40 53Q41 44 52 44',4)+star(72,58,9)+dot(85,85,3)+dot(35,85,3),-10],
  ['rover','Lunar rover','Mondfahrzeug',19,
    p('M5 46H43L54 59H109V80H12Z')+box(65,35,22,25,4)+l('M76 37V14M25 44V19M101 60V47',5,R)+
    box(58,8,35,19,4)+dot(68,17,5)+dot(83,17,3)+p('M7 7 42 19Q20 36 7 7')+l('M20 68H43',4)+
    rep(3,i=>disc(23+i*37,91,20,W)+disc(23+i*37,91,16)+dot(23+i*37,91,6)),-7],
  ['shuttle','Space shuttle','Raumgleiter',4,
    p('M60 1C76 13 74 33 75 49L111 86V101L74 94V105H46V94L9 101V86L45 49C46 33 44 13 60 1Z')+p('M49 30Q60 22 71 30L68 38Q60 33 52 38Z',W)+
    l('M45 51V96M75 51V96M60 80V98',4)+p('M47 109H73L77 117H43Z'),37],
  ['station','Orbital station','Orbitalstation',3,
    ring(60,60,45,13,R)+rep(6,i=>g(i*60,l('M60 15V37',7,R)+box(53,3,14,24,3,R)))+
    disc(60,60,26)+box(54,0,12,12,3)+dot(60,60,14)+disc(60,60,7),-15],
  ['lander','Landing module','Landemodul',17,
    p('M29 66V40L44 24H76L91 40V66Z M27 70H93V82H27Z')+l('M60 26V9',4,R)+dot(60,8,5,R)+box(38,42,18,14,4,W)+box(64,42,18,14,4,W)+
    l('M28 75 10 104M3 104H22M92 75 110 104M98 104H117',6,R)+p('M37 96 45 86H75L83 96Z')+l('M48 101V109M60 101V117M72 101V109',4,R)],
  ['balloon','High-altitude balloon','Höhenballon',6,
    p('M60 2C113 2 110 61 74 87H46C10 61 7 2 60 2Z')+l('M59 3C33 18 39 61 54 84M61 3C87 18 81 61 66 84M24 49Q60 60 96 49',4)+
    l('M48 87 53 99M72 87 67 99',4,R)+p('M45 97H75L71 115H49Z'),-10],
  ['saucer','Flying saucer','Fliegende Untertasse',10,
    oval(60,60,59,18)+p('M28 51A32 32 0 0 1 92 51Z')+l('M22 46Q60 58 98 46M43 40Q44 29 57 27',5)+rep(5,i=>dot(19+i*20.5,[60,63,64,63,60][i],4))+
    l('M44 85 30 103M60 86V110M76 85 90 103',5,R),-11],
  ['booster-catch','Booster catch','Auffangen einer Raketenstufe',5,
    tr(-0.5,2.5,box(43,8,35,72,5)+p('M43 32Q43 10 60 0Q78 10 78 32ZM48 80H73L78 88H43Z')+
      l('M44 28H77M44 66H77M55 15H65',4)+l('M61 94v19M50 95v10M72 95v8',4,R)+
      l('M5 104H29M17 104V28H34V42M92 104H116M104 104V28H87V42',7,R)+l('M17 69L32 51H42M104 69L89 51H79',5,R)),0,0.991],
  ['deorbit-brake','Aerobrake','Atmosphärenbremse',17,
    tr(-2,8.5,g(-26,p('M14 54L39 26H81L106 54Q60 69 14 54Z')+box(47,34,26,13,5,W)+
      p('M2 57Q59 77 118 57Q106 92 60 92Q14 91 2 57Z')+l('M5 86Q60 123 115 86',6,R)+l('M23 18V4M97 18V4M60 14V-2',5,R))),0,1.048],
  ['flyby-sail','Solar sail flyby','Vorbeiflug mit Sonnensegel',0,
    tr(2,-3,g(-9,p('M59 1L119 61 59 121 -1 61Z')+l('M7 61H111M59 8V114M34 36L84 86M84 36L34 86',4)+box(46,48,26,26,6,W)+
      box(50,52,18,18,4)+p('M-6 81Q3 98 27 114C7 124-9 109-6 81Z')+star(102,25,10,R))),0,1.041],
  ['gimbal-trainer','Gimbal trainer','Kardanischer Trainingssimulator',6,
    tr(0,0.5,ring(60,54,49,7,R)+g(30,oval(60,54,28,55)+oval(60,54,21,48,W),60,54)+p('M38 61Q56 67 72 61L64 76H48Z')+
      box(48,40,26,29,6)+l('M56 50H67',5)+p('M12 61L1 114H33ZM108 61L119 114H87Z')+l('M3 114H117',6,R)+disc(12,61,8)+
      disc(108,61,8)),0,0.967],
  ['ion-thruster','Ion thruster','Ionentriebwerk',19,
    tr(-4,0.5,g(32,box(30,4,60,67,13)+box(36,0,48,15,4)+p('M36 58H84L97 76H23Z')+
      l('M36 20H84M40 31V45M51 31V45M62 31V45M73 31V45M35 57H85',4)+oval(60,76,37,11,W)+oval(60,77,33,7)+
      l('M38 92V103M49 93V115M60 94V130M71 93V115M82 92V103',4,R)))],
  ['moonhopper','Moonhopper','Mondhüpfer',3,
    tr(-9,6.5,g(-9,p('M20 63L23 34 44 14H83L103 38 101 63 86 75H35Z')+p('M35 41L49 25H75L88 41Z',W)+l('M61 24V44',5,R)+
      l('M21 52H100M34 63H49M77 63H87',4)+l('M40 69L25 79 15 104H4M82 68L99 80 110 104H120',7,R)+p('M52 72H70L75 85H47Z')+
      l('M61 94v19M50 95v10M72 95v8',4,R)+l('M84 18L101 2',4,R)+disc(102,2,5))),0,0.968],
  ['orbital-tug','Orbital tug','Orbitalschlepper',21,
    tr(-2,-4,g(-23,box(2,29,108,62,18)+p('M26 40L14 17H62L73 33H91L108 54ZM33 79L15 104H53L71 88Z')+
      l('M17 32V89M74 32V91M29 48H57M29 60H45',4)+box(84,46,16,24,5,W)+box(114,41,9,38,3)+l('M34 17V4H49M110 60H115',5,R))),0,1.048],
  ['pressure-lock','Pressure vestibule','Druckschleuse',2,
    tr(-0.5,1.5,g(-6,p('M8 87V34C8 3 45-9 84 14C103 24 113 31 113 52V95L85 113H59L15 96Z')+
      p('M55 106V55C55 25 106 23 106 56V94L84 106Z',W)+p('M64 96V57C64 35 98 35 98 57V89L83 96Z')+dot(81,61,10)+
      disc(81,61,5)+l('M17 44Q21 19 41 21M19 66L41 75M19 78L41 87M71 84L89 80',4))),0,1.054],
  ['skydive','Orbital skydive','Fallschirmsprung aus der Umlaufbahn',10,
    tr(2.5,-3,g(19,p('M41 49L27 45 14 24C9 15-6 22-1 32L14 58Q16 62 22 63L42 68 39 80 20 91 8 89Q-6 89-2 103L0 108 25 111 59 95 89 108 107 109Q122 106 116 93L94 90 81 78 78 66 99 59Q106 56 109 47L120 29Q122 20 111 18Q105 18 98 34L92 43 79 46 72 41H48Z')+
      disc(61,20,19)+box(47,12,28,13,6,W)+disc(54,16,2.5)+l('M46 48L61 63 76 48M44 76H76M22 39L10 47M100 40L112 47',4))),0,0.844],
  ['skyhook','Skyhook pickup','Aufnahme am orbitalen Fangseil',12,
    tr(-6,-0.5,g(-9,box(38,1,44,14,4)+l('M60 12V28C94 30 85 65 62 65Q39 65 40 47',10,R)+p('M39 34L31 48H47Z')+
      l('M55 61L8 85M65 64L108 85',4,R)+p('M5 83H115V114H5Z')+l('M29 85V113M91 85V113M47 98H73',5)))],
  ['space-elevator','Orbital elevator','Weltraumaufzug',16,
    tr(-2.5,-1.5,g(-12,l('M61 22V98',6,R)+p('M4 20L32 3H87L116 20 88 31H32Z')+l('M33 17H84',4)+
      p('M39 48L61 40 83 48V72L61 80 39 72Z')+l('M40 49L61 56 82 49M61 57V78',3.5)+
      p('M3 114L28 98H44L52 89H70L78 98H94L119 114Z')+box(47,101,28,6,3,W))),0,0.924],
  ['specimen-return','Sample return','Rücktransport einer Probe',1,
    tr(-11,4,g(-21,p('M7 81L32 20Q35 12 49 12H73Q86 12 90 23L113 81Q59 99 7 81Z')+l('M27 32Q60 41 93 32',4)+
      p('M44 51L60 42 76 51V68L60 77 44 68Z',W)+p('M50 55L60 49 70 55V65L60 70 50 65Z')+l('M5 91Q60 111 115 91',8,R)+
      box(42,1,36,7,3))),0,1.026],
  ['tether-reel','Tether reel','Haltespule für ein Seil',23,
    tr(-2.5,-2.5,g(-6,oval(51,55,48,44)+p('M60 11C121 11 121 99 60 99H47V11Z')+ring(62,55,38,4)+ring(62,55,21)+
      dot(62,55,7)+rep(4,i=>g(90*i,dot(62,25,4),62,55))+l('M38 93Q70 126 102 104',6,R)+g(-40,box(96,96,24,15,4),104,103))),0,0.983],
  ['touchdown-pad','Landing target','Landeziel',16,
    tr(0,-9.5,p('M0 86L59 56 120 86V98L59 126 0 98Z')+l('M3 87L59 115 117 87M59 116V124',4)+oval(60,86,33,14,W)+
      oval(60,86,24,9)+oval(60,86,11,4,W)+p('M32 38L46 13H74L88 38 80 47H40Z')+box(47,23,26,10,4,W)+
      l('M37 41L28 57H18M83 41L92 57H102',6,R)+l('M60 53V74',4,R,'3 6')),0,1.008],
  ['window-watch','Forward observation port','Vorderes Beobachtungsfenster',4,
    g(12,box(8,3,104,114,42)+box(18,13,84,86,34,W)+p('M15 80Q48 42 105 63V84L96 89 84 98 61 103 29 99Z')+
      l('M26 81Q57 59 96 73',4)+star(72,34,16,R)+disc(43,39,7)+rep(3,i=>dot(45+15*i,108,3))),0,0.966]
]]


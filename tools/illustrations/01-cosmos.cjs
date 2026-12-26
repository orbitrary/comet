'use strict'
const {CORE,R,W,p,l,dot,disc,oval,ring,g,tr,rep,star,D,A}=require('./primitives.cjs')
module.exports=['Celestial objects','Himmelskörper',[
  ['saturn','Ringed planet','Ringplanet',6,
    disc(60,60,43)+l('M15 48C-30 81 156 78 105 48',16,W)+l('M15 48C-30 81 156 78 105 48',7,R)+l('M43 32Q53 26 65 27',4),-25],
  ['lunar','Crescent moon','Sichelmond',9,
    p('M74 8A53 53 0 1 0 110 86A49 49 0 0 1 74 8Z')+star(86,44,21,R)+dot(59,60,4,R)+l('M23 70Q26 86 43 94',4)],
  ['meteor','Shooting star','Sternschnuppe',7,
    p('M28 57C49 25 86 9 127 4Q64 25 44 66ZM44 65Q83 19 127 13Q85 31 56 81ZM52 87Q91 43 118 33Q85 63 61 100Z')+
    g(-14,l('M37 33Q40 26 44 34L54 56L79 59Q86 60 81 66L62 83L67 108Q68 115 61 112L40 100L18 112Q11 115 13 107L18 83L0 66Q-5 60 2 59L27 56Z',10)+
      p('M37 33Q40 26 44 34L54 56L79 59Q86 60 81 66L62 83L67 108Q68 115 61 112L40 100L18 112Q11 115 13 107L18 83L0 66Q-5 60 2 59L27 56Z')+
      l('M19 68L34 66L40 53',5),40,76)+star(91,81,12,A),1,1.03,
    {x:161,y:99,path:'M87 130C51 156 59 173 103 154M239 54Q245 52 253 51'}],
  ['whirlpool','Spiral galaxy','Spiralgalaxie',1,
    rep(2,i=>g(i*180,
      p('M-3 72C-8 21 66-6 101 29C130 58 92 90 55 82C88 77 103 54 86 40C64 22 13 33-3 72Z')+
      disc(101,14,4)+disc(111,22,2.4)+disc(87,10,2.3)))+
    disc(60,60,17)+star(60,60,13),-24,1,
    {path:'M90 111C39 123 26 61 70 65Q81 65 103 69M230 101Q260 111 273 132'}],
  ['eclipse','Solar eclipse','Sonnenfinsternis',12,
    rep(10,i=>g(30*i,p(i%3?'M55 22L60 2L65 22Z':'M54 21L60-8L66 21Z')))+
    disc(60,60,46)+disc(63,63,38,W)+disc(63,63,34,D)+
    disc(29,29,15.5,W)+star(29,29,14,R)+
    l('M44 43Q53 34 66 34',3.5,R),0,.96,
    {path:'M79 105C36 112 31 158 85 155Q94 155 108 152M230 87Q271 63 259 54'}],
  ['craters','Craters','Kraterlandschaft',5,
    disc()+dot(40,42,18)+dot(46,45,14,R)+ring(73,75,15,6)+dot(90,41,7)+dot(29,73,6)+dot(47,89,4)+dot(69,29,4),-12],
  ['constellation','Constellation','Sternbild',16,
    disc()+l('M26 70 46 37 64 58 89 43 81 79 58 91 64 58',3)+dot(26,70,6)+dot(46,37,5)+star(64,58,14)+dot(89,43,6)+dot(81,79,4)+dot(58,91,5)],
  ['asteroid','Asteroid belt','Asteroidengürtel',2,
    p('M-5 50L-1 36L12 34L22 44L17 54L3 57ZM24 26L37 19L48 25L45 32L32 35L26 33ZM59 17L71 17L78 22L74 28L64 26ZM91 24L101 26L103 33L94 35Z')+
    disc(113,43,4)+disc(110,55,2.7)+disc(93,60,2.7)+disc(15,64,3.8)+disc(56,34,2.5)+
    p('M26 61L43 43L63 41L84 54L89 78L79 96L55 103L32 92L23 77Z')+
    g(-22,oval(48,63,13,9,W)+oval(49,65,8,4),48,63)+
    l('M75 64L78 77L71 88',4.5)+dot(45,83,4.7)+
    p('M-5 78L8 71L17 81L11 94L-4 90ZM94 88L104 70L118 65L128 80L124 94L108 101Z')+
    l('M105 83L110 77',4),-25,1.04,
    {y:95,path:'M85 80Q81 80 78 82C-5 116 49 159 88 140M242 89Q243 91 253 78'}],
  ['orrery','Planetary orbits','Planetenbahnen',8,
    disc()+ring(60,60,36,3.8)+ring(60,60,21,3.8)+dot(60,60,11)+dot(80,30,10,R)+dot(80,30,7)+dot(39,60,7)+dot(75,93,4)],
  ['black-hole','Black hole','Schwarzes Loch',13,
    p('M-24 59C13 53 3 6 60 6C107 6 109 55 144 59C96 58 99 20 60 20C19 20 31 58-24 59Z')+
    p('M-12 77C18 77 28 107 60 107C96 107 98 77 132 77C104 83 103 116 60 116C18 116 21 83-12 77Z')+
    disc(60,63,39)+disc(60,63,35,CORE)+
    p('M13 59C41 58 76 68 108 63L108 76C78 85 43 75 13 71Z',W)+
    p('M-26 66C21 54 69 78 146 63C78 90 21 62-26 66Z')+
    p('M22 35C30 17 51 9 68 12Q42 14 22 35Z',W),-14,.96,
    {path:'M80 111C39 117 26 61 70 65Q81 65 88 67M244 105Q264 113 273 132'}],
  ['binary','Binary stars','Doppelstern',2,
    disc(41,63,38)+star(37,61,23)+ring(87,41,27,10)+disc(87,41,25)+star(87,41,17)+l('M20 107Q59 127 92 91',4,R)+dot(96,87,5,R),-12],
  ['aurora','Northern lights','Polarlicht',18,
    disc()+l('M14 59Q37 27 59 51T105 46M21 71Q38 46 58 65T98 63',5)+p('M21 90 39 73 53 86 70 77 93 98 57 93 43 100Z',W)+star(64,30,9)],
  ['asteroid-family','Fragment family','Gruppe von Bruchstücken',7,
    tr(-7,-4,g(9,p('M8 41L36 16L74 21L85 54L59 86L27 80Z')+l('M10 40L42 45L70 20M42 45L51 83M43 44L69 63',5)+dot(30,34,4)+
      p('M90 13L107 9L119 28L99 37L88 26ZM71 92L93 71L112 84L105 105L86 112Z')+l('M84 91L98 94L105 80',4)+disc(26,102,7)+
      disc(47,111,4))),0,1.054],
  ['dark-filament','Dark nebula filament','Filament eines Dunkelnebels',2,
    tr(-2,0,g(8,disc(60,60,54)+
      p('M8 97C33 60 33 60 54 48L42 19L57 34L75 18L62 43Q83 39 114 6L105 47L91 61L102 89L73 76Q67 96 24 110Q61 87 56 68L32 83L26 104Z',W)+
      star(34,40,12)+star(75,93,7)+p('M31 93Q54 59 82 56Q61 65 54 92Z'))),0,0.974],
  ['dust-vortex','Dust vortex','Staubwirbel',10,
    tr(-0.5,-12,g(-20,p('M113 38C51-4-1 48 59 49C96 46 117 63 108 95Q93 70 47 76Q-5 72 9 36Q35-22 113 38M1 76C37 108 69 60 98 100C53 91 23 140 1 76')+
      p('M20 31Q39 12 70 23Q36 23 20 31',W)+star(69,50,16)+disc(108,43,5)+disc(5,112,4.5)))],
  ['gegenschein','Counterglow','Gegenschein',9,
    tr(1.5,0,g(-9,disc(60,60,54)+p('M-3 72Q24 78 46 62Q78 29 122 39L112 48Q94 41 61 74Q22 101 2 82Z',W)+oval(53,66,21,6)+
      star(52,64,7)+star(36,39,14)+dot(73,24,4)+dot(91,70,4)+dot(39,93,3)+star(74,85,9))),0,0.932],
  ['gravitational-lens','Gravitational lens','Gravitationslinse',0,
    tr(-2,1.5,g(18,disc(61,58,32)+star(60,57,20)+l('M15 49A47 47 0 0 1 84 17M106 68A47 47 0 0 1 37 99',12,R)+
      p('M98 15Q118 24 115 56Q108 32 98 30M5 61Q7 91 25 101L19 84Z')+disc(22,28,5)+disc(97,86,5))),0,1.026],
  ['ion-front','Ionization front','Ionisationsfront',1,
    tr(0,1,g(-6,p('M0 104Q18 20 92 19L118 8Q104 31 68 45Q111 31 115 21Q103 63 71 65L21 99Z')+
      p('M14 94Q35 48 77 30Q31 67 14 94',W)+l('M30 109Q56 93 81 92M78 80L99 67',6,R)+disc(107,83,6)+star(53,51,13)+
      disc(45,18,4))),0,1.063],
  ['magnetosphere','Magnetosphere','Magnetosphäre',4,
    tr(-3.5,9,g(-15,disc(45,61,28)+l('M18 53Q42 40 68 55M18 65Q39 54 71 66',5)+
      l('M111 12C71 40 26-11 7 47Q-9 102 57 94Q76 92 110 112',7,R)+
      p('M61 27C95 29 81 54 121 34Q90 62 77 45ZM61 92Q92 45 119 83Q99 73 83 92Z'))),0,1.008],
  ['moon-braid','Orbital resonance','Bahnresonanz',6,
    tr(-3.5,3,g(-8,dot(59,59,45)+ring(59,59,45,5,R)+disc(57,60,17)+star(57,59,10)+g(-26,oval(59,59,59,21,R,5))+
      dot(37,20,24)+disc(37,20,20)+l('M25 20q2 -12 13 -12',4)+dot(104,59,18)+disc(104,59,14)+
      l('M95.6 59q2 -8.4 9.1 -8.4',4)+dot(32,95,15)+disc(32,95,11)+l('M25.4 95q2 -6.6 7.15 -6.6',4))),0,1.009],
  ['penumbra','Penumbra transit','Durchgang durch den Halbschatten',5,
    tr(0,-1.5,g(19,disc(60,60,54)+p('M43 7Q114 56 42 113Q89 62 43 7',W)+p('M72 4Q117 48 73 117Q129 66 84 6',W)+
      dot(53,64,22)+disc(52,64,16)+star(26,39,8)+dot(35,91,3))),0,0.991],
  ['protostar','Protostar cocoon','Hülle eines Protosterns',8,
    tr(2,3.5,g(-13,p('M5 41C27 26 18 2 58 8C92-4 93 23 111 42C128 67 94 82 89 102C72 120 31 108 27 88Q-7 77 5 41')+
      star(59,57,34)+l('M18 57Q30 24 58 24M56 96Q91 86 99 54M82 34L91 41',5)+dot(37,71,4)+dot(74,77,3)))],
  ['pulsar-cone','Pulsar cones','Strahlungskegel eines Pulsars',3,
    tr(2.5,0,g(-32,disc(60,60,27)+p('M48 30L36 2H84L70 30Z M50 90L35 118H87L71 90Z')+l('M33 59Q57 45 88 61',5)+
      l('M35 32C6-6-4 83 31 94M87 30C118 1 123 82 92 100M27 42Q11 55 31 80M92 42Q108 55 91 80',4.5,R))),0,0.96],
  ['quasar-jets','Quasar jets','Jets eines Quasars',11,
    tr(0,-1.5,g(-26,disc(60,60,26)+oval(60,60,59,17)+oval(60,58,47,10,W)+oval(60,57,31,5)+
      p('M52 44L39 3L69 17L65 42ZM54 75L68 76L79 116L50 105Z')+l('M48 13L57 32M62 86L68 103',4.4))),0,1.139],
  ['roche-lobes','Roche lobes','Roche-Grenzflächen',12,
    tr(1.5,2,g(-27,p('M61 41C98-7 127 49 113 72C99 93 83 92 62 72Q36 110 8 81C-10 52 16 15 43 26Q52 29 61 41')+
      dot(34,60,19)+disc(34,60,12)+dot(91,57,13)+star(59,57,9)+l('M17 37Q37 21 55 40M75 76Q90 87 104 73',4))),0,1.119],
  ['sunspot-chain','Sunspot chain','Sonnenfleckenkette',21,
    tr(0.5,0,g(16,disc(60,60,54)+l('M26 31Q61 15 94 30M8 69Q51 89 110 67M24 89Q54 102 91 91',5)+oval(36,47,15,12,W)+
      oval(40,47,8,7)+dot(67,51,8)+dot(85,59,5)+dot(96,44,4)+dot(53,62,3))),0,1.009],
  ['tidal-tail','Tidal tail','Gezeitenschweif',13,
    tr(0,3.5,g(12,p('M7 86C-8 9 83 29 92 3C101 44 31 37 21 68Q60 37 84 54C110 75 82 92 66 93Q31 94 53 73Q20 83 19 112Z')+
      p('M34 111Q91 93 114 38Q113 105 34 111')+star(69,70,15)+disc(15,27,6)+disc(35,15,4)))]
]]


'use strict'
const {R,W,p,l,dot,disc,oval,ring,box,transform,g,tr,star}=require('./primitives.cjs')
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
    disc()+p('M10 55 31 36 49 48 69 27 110 58 87 49 71 42 48 57 31 50Z M17 91Q26 77 59 76C91 75 65 62 48 68Q60 60 79 68C99 79 68 82 53 86Q41 89 51 109Q32 106 17 91Z',W)+star(42,27,8)],
  ['basalt-amphitheater','Basalt amphitheater','Amphitheater aus Basalt',0,
    tr(1,2,g(-7,p('M4 19L22 11L31 16L49 7L65 14L86 4L101 12V28L116 34V87L101 108L62 116L23 110L4 94Z')+
      l('M22 11L34 20L47 14L60 23L81 14L99 21M34 20V75M60 23V66M81 14V69M100 18V82M19 30V91',4.5)+oval(60,86,52,22,W)+
      oval(60,82,44,12)+oval(60,78,32,8,W)+star(63,80,5,R))),0,0.967],
  ['crater-pass','Crater pass','Kraterpass',12,
    tr(-0.5,1.5,g(-5,p('M-3 93L29 37L43 47L79 13L96 44L119 83Q73 125-3 93')+
      p('M28 47L40 58L78 25L91 48L78 38L73 50L63 47L44 65Z',W)+p('M5 97C5 73 84 95 85 60Q107 86 43 90L38 101Z',W)+
      l('M20 70L26 60M65 70L73 66',4)+disc(25,18,11)+dot(22,16,3))),0,1.008],
  ['dune-causeway','Dune causeway','Dammweg durch die Dünen',11,
    tr(-2,1.5,g(-6,p('M0 66Q32 37 63 58Q90 28 120 47V96Q60 119 0 96Z')+
      p('M23 104Q34 88 71 74Q98 62 68 56Q116 54 89 74Q61 89 59 107Z',W)+l('M13 72Q36 55 54 65M84 92L103 85',4)+
      disc(47,24,17)+p('M10 42Q44 38 72 42Z',W)+l('M74 24H95M82 34H110',4,R))),0,1.016],
  ['dust-wall','Martian dust wall','Staubwand auf dem Mars',17,
    disc(18,25,14)+
    p('M-3 85L8 76L14 54L32 51L39 75L59 86Z')+
    l('M1 73H21',4)+
    p('M17 86Q15 70 40 65Q30 46 56 39Q54 18 76 18L100 60L98 85Z',W)+
    p('M-4 96Q9 90 26 90Q22 71 48 70C34 57 43 40 62 43Q54 21 79 22C92-1 116 11 113 31Q131 35 116 57Q130 68 115 79Q113 98 67 95Q93 104 118 99C87 119 23 87-4 102Z')+
    l('M65 70C39 60 60 37 78 52M88 27Q100 19 103 33M49 83H92Q108 83 105 70',5)+
    l('M-4 45H16M6 111H42',4,R),0,.95,
    {path:'M86 111Q35 118 63 87Q77 76 91 71M227 61Q250 62 270 85'}],
  ['ejecta-shelf','Ejecta shelf','Terrasse aus Auswurfmaterial',7,
    p('M-3 81L16 67L27 68L38 53L64 47L77 32L95 31L105 50L124 58L104 64L79 59L51 69L42 81L18 84Z')+
    p('M0 89L19 90L47 86L56 74L81 65L104 70L123 64L122 79L105 85L81 80L64 85L54 96L26 102L14 99Z')+
    p('M24 108L58 102L68 90L81 86L105 91L119 87L108 102L87 99L69 112L43 115Z')+
    p('M46 35Q25 23 0 42Q22 13 54 29ZM69 25Q60 8 34 4Q64 1 77 19Z')+
    p('M12 52L16 41L29 40L33 51L25 58ZM90 15L99 6L108 12L103 22Z')+
    disc(7,15,3)+disc(112,38,3),-5,1,
    {x:157,y:95,path:'M83 135C52 158 64 171 103 154M227 58Q240 53 253 51'}],
  ['frost-rift','Frost rift','Frostspalte',20,
    tr(-2,2.5,g(-12,p('M5 50L25 14L69 6L108 38L118 78L70 111L19 104Z')+
      l('M8 52L51 39L72 48L108 37M20 103L36 66L61 58M89 96L70 78L113 69M26 14L46 26',4.8)+
      p('M62 6L45 37L60 48L47 57L63 73L42 110H61L73 69L59 59L72 46L57 34L75 3Z',W)+dot(86,56,4.5))),0,0.966],
  ['heliopause','Heliopause crossing','Durchquerung der Heliopause',11,
    tr(-5.5,1.5,g(-15,p('M113 20C-24-36-26 157 113 102C10 115 10 5 113 20')+disc(61,62,25)+star(61,62,18)+
      p('M81 43L119 50L85 65L94 56Z')+l('M89 82L114 79M78 32L98 31',5,R)+disc(115,66,4))),0,1.081],
  ['ice-spires','Ice spires on Europa','Eisnadeln auf Europa',2,
    tr(3.5,3.5,g(6,p('M0 91L22 30L36 41L57 2L73 38L91 20L117 100L51 112Z')+
      l('M24 38L19 85L41 94M37 41L31 75M59 13L51 85L73 96M74 40L80 83M92 29L98 86',5)+
      p('M0 86L61 100L114 86L120 94L61 109L0 93Z',W)+star(99,5,8,R))),0,1.008],
  ['lava-tubes','Lunar lava tubes','Lavaröhren auf dem Mond',4,
    tr(-1,-3,g(-9,p('M1 82L14 36L40 14L91 18L116 69L106 101L44 110L8 103Z')+
      p('M17 86L25 48L51 30L87 34L104 72L84 47L54 43L37 55L29 89Z',W)+
      p('M41 88C54 50 99 55 83 77Q94 85 110 86L98 95Q66 95 69 78Q67 70 41 88',W)+l('M11 96L48 99M45 18L54 29',4))),0,1.054],
  ['mesa-beacon','Mesa beacon','Funkfeuer auf einem Tafelberg',23,
    tr(-3,4.5,g(-4,p('M0 105L22 74L28 55H93L99 77L119 105Z')+
      p('M16 91L37 77H66L52 83H37L29 91ZM74 64H88L100 91L90 86Z',W)+box(42,40,36,12,4)+box(51,15,18,29)+
      transform('translate(60 24) scale(-1 1)',l('M19-8Q24 0 19 8M30-18Q42 0 30 18',5,R))+
      transform('translate(60 24) scale(1 1)',l('M19-8Q24 0 19 8M30-18Q42 0 30 18',5,R))+l('M31 65H57M45 95H70',4))),0,1.017],
  ['mirror-lake','Mirror lake at Mare Serenitatis','Spiegelsee am Mare Serenitatis',22,
    tr(1,0,g(-6,p('M-1 67L36 18L55 43L79 5L122 67Z')+
      p('M24 44L36 29L50 49L36 41L32 46ZM62 45L79 17L97 46L83 38L78 43L73 34Z',W)+p('M9 74H108L78 106L55 84L38 99Z')+
      l('M24 85H47M65 95H96',4)+l('M10 107H47M65 114H92',5,R)+disc(9,24,9))),0,0.968],
  ['salt-flats','Salt flats beneath twin moons','Salzebenen unter Zwillingsmonden',8,
    tr(-1.5,-1.5,g(-7,p('M2 62H118V96L94 109H22L2 96Z')+
      l('M39 61L46 73H77L85 61M46 73L29 91L2 85M77 73L95 91L117 85M29 91L52 110M95 91L73 110',5)+disc(43,29,21)+
      disc(82,34,11)+l('M4 52H27M94 52H117',4,R))),0,0.992],
  ['sky-arch','Phobos sky arch','Himmelsbogen auf Phobos',23,
    tr(-6.5,-1.5,g(-8,p('M0 110L11 44L38 14L86 8L107 27L120 112L86 107L80 51L63 39L40 53L28 104Z')+
      l('M16 74L29 44L55 27L82 26M88 51L100 87M43 14L49 27',5)+star(57,75,16,R)+l('M39 110H78',5,R)))],
  ['terminator-track','Terminator track','Spur an der Tag-Nacht-Grenze',1,
    g(15,disc(60,60,54)+p('M33 13Q106 47 62 115A54 54 0 0 0 33 13Z',W)+ring(60,60,51,7,R)+
      l('M16 84L38 66L62 68L45 39L33 48L13 28',5)+dot(20,88,5)+dot(39,66,5)+dot(46,39,5)+disc(89,39,6)+disc(98,59,4)),0,1.009],
  ['twilight-swale','Twilight swale','Senke in der Dämmerung',11,
    tr(-3,1,g(-5,p('M1 65Q30 46 66 64Q88 41 116 40L121 102Q64 120 2 105Z')+
      l('M3 98Q43 60 119 85M2 81Q20 63 55 72M61 70Q83 56 113 54M71 99L102 95',5)+
      p('M51 4C14-4 3 48 43 50Q65 49 67 31C32 45 26 12 51 4')+star(80,21,10,R))),0,0.967]
]]


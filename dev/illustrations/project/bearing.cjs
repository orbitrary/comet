'use strict'
const {sign,R,A,W,p,l,disc,dot,star,box,oval,g} = require('./pen.cjs')

module.exports = {
  // Pyxis. The passage through the cliffs points to the bearing star.
  azimuth: sign(0, 'M98 90C47 85 19 155 85 155Q104 155 122 149M223 90Q271 70 259 54',
    l('M13 78A50 50 0 0 1 37 19M83 19A50 50 0 0 1 107 78',8,R)+
    l('M19 36l8 6M101 36l-8 6',4.6,R)+
    star(60,17,15,A)+
    p('M8 72L32 48L46 64L49 73L27 83L46 82L36 108Q14 98 8 74ZM112 72L91 47L74 64L71 73L93 83L74 82L84 108Q106 98 112 74Z')+
    p('M60 39L70 87L60 112L50 87Z')+p('M60 57L64 86L60 99L55 86Z',W),0,1.02),

  // Nereid. A short floating spar, an open frame and a curling wave.
  sounder: sign(17, 'M87 116Q36 117 63 87Q83 68 111 64M201 63Q251 58 270 85',
    g(11,p('M19 69H90L84 91Q45 97 25 90Z')+
      l('M33 73L45 35H61L76 73M53 36V23M42 53H65',8.4,R)+
      dot(53,25,5.5,A)+l('M40 18Q53 6 66 18M32 11Q53-10 74 11',4.2,A)+l('M34 82H73',4.5),53,73)+
    p('M-3 102C24 79 48 109 74 97C94 88 93 71 119 73C105 81 110 103 86 110C56 120 27 89-3 102Z')+
    l('M18 109Q29 107 45 116',5,R),0,1.04,159,96),

  // Horologium. Hour marks follow the perspective of the dial.
  sundial: sign(7,'M98 108C39 140 57 177 103 154L108 151M209 54Q232 48 253 51',
    oval(60,82,57,28)+p('M3 83Q6 106 60 107Q112 105 117 81V91Q109 115 61 116Q8 114 3 92Z')+
    l('M7 89C25 109 94 112 113 89',4.5)+
    p('M30 80L73 5L84 80Z',W)+p('M34 78L72 9L79 77L63 83Z')+
    p('M63 81L72 21L73 77L99 87L68 86Z',W)+
    l('M19 78l7 1M29 91l6 -3M46 97l3 -4M64 98v-4M81 97l-2 -4',4)+
    star(28,32,12,R)+dot(98,37,5,R),-9,1.03,159,92),

  // Caelum. The light sits in the open slit, not on the outside of the dome.
  astrolabe: sign(1,'M97 104C34 120 17 65 70 65Q83 65 103 68M214 94Q263 115 273 132',
    p('M5 84V75H15V61H28V42Q28 36 33 31L49 17V74L39 84ZM115 84V75H105V61H92V42Q92 36 87 31L71 17V74L81 84Z')+
    p('M5 88H34L12 109H5ZM115 88H86L108 109H115ZM48 79H72L79 85H41ZM37 90H83L90 97H30ZM25 102H95L103 110H17Z')+
    l('M40 38V61M80 38V61',4)+star(60,47,19,W)+star(60,47,15,A)+dot(60,13,4.5,R),0,1.01,157,94),

  // Merak. A tilted pair of peaks picks up the line to the pole star.
  needle: sign(16,'M109 87Q47 103 45 136Q45 164 93 148M206 95Q222 86 229 76',
    p('M54 1C11 9 10 54 47 64Q65 67 76 32C42 49 32 19 54 1Z')+
    l('M22 74L34 56L50 80L77 43L90 62',11,W)+p('M-1 104L34 56L50 80L77 43L119 105Z')+
    p('M11 96L34 66L44 81L33 76ZM42 99L77 53L103 90L76 71L68 78L65 72Z',W)+
    l('M13 113H71',5,R)+star(99,20,16,A)+dot(60,29,4,R),-5,1.02,160,96),

  // Elara. The two panels belong to one transmitter above the radio horizon.
  relay: sign(2,'M90 85Q84 79 78 82C-5 116 61 151 108 141M215 104Q239 92 253 78',
    g(-14,box(39,14,42,43,7)+box(0,19,34,32,4)+box(86,19,34,32,4)+
      l('M17 20V50M2 35H32M103 20V50M88 35H118',3.6)+
      dot(60,35,10)+star(60,35,7,R)+l('M60 16V4',5,R)+dot(60,4,4,R)+
      p('M46 61Q60 82 74 61Z')+l('M53 75Q60 81 67 75M48 82Q60 92 72 82',4,A),60,36)+
    p('M0 119Q40 76 121 101Q72 98 46 118Z')+
    l('M79 111Q91 107 108 108',5,R),0,1.03,160,100),

  // Errai. The twin cliffs form the sides of a resonator.
  tuning: sign(22,'M90 128C67 140 30 126 50 99Q62 82 96 75M211 58Q245 57 267 72',
    p('M-3 99L15 69L25 16L35 30L36 78L46 90ZM123 99L105 69L95 16L85 30L84 78L74 90Z')+
    disc(60,40,23)+star(60,39,14)+
    l('M42 67Q60 83 78 67M41 78Q60 94 79 78',4.4,R)+
    l('M38 99H82M50 109H70',5,A),0,1.04),

  // Lyra. Strings bridge the soundboard and the wind-cut crown.
  gramophone: sign(6,'M99 105C62 129 20 82 65 68Q78 64 89 65L110 67M223 112Q232 120 243 128',
    p('M10 108C3 23 41-9 113 22C120 95 78 126 10 108Z M32 96Q83 98 99 36C51 13 24 42 32 96Z')+
    l('M41 32L48 104M60 25L67 99M79 28L84 87',5.8,R)+
    l('M21 71Q18 47 39 29',4)+star(74,61,23,W)+star(74,61,15.5,A),-6,1.06),

  // Vela. A star stream is caught by a single broad, wind-filled sail.
  cassette: sign(19,'M90 110C39 141 56 174 103 154L107 152M213 66Q237 51 253 51',
    p('M12 79Q55 54 68 13Q76 40 61 78ZM75 32L110 77H69Q78 54 75 32Z')+
    p('M3 85L118 81L95 100L30 101Q15 98 3 85Z')+
    l('M23 110Q43 103 68 109T109 108',5,R)+star(46,63,11)+
    star(70,3,8,A)+star(33,22,8,R)+dot(48,20,3.8,R)+dot(56,15,2.4,R),-10,1.03,158,96),

  // Alcyone. Six lights encircle the star above an opening in the ice.
  chime: sign(10,'M90 126C64 138 37 120 50 99Q63 80 96 71M214 55Q250 54 267 72',
    disc(59,51,30)+l('M38 47Q41 35 54 31',4.2)+
    star(17,39,11,A)+star(52,7,9,R)+star(99,24,12,R)+star(104,65,10,A)+dot(73,91,5,R)+dot(24,78,6,R)+
    p('M-2 69L14 90L56 111L40 111L-2 97ZM122 75L120 101L62 116L95 92L105 91Z'),0,1.01),
}

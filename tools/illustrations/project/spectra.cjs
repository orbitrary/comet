'use strict'
const {sign,R,A,W,p,l,disc,dot,ring,star,oval,g,rep}=require('./pen.cjs')

// Daphnis. A circular moon and a restrained crest sharpen the two tips.
function daphnis(){
  const rim=p('M-7 42C16 6 59-7 100 10.5C42.5 2 25 42-7 42Z')
  const crest=p('M-7 50C24 50 41 17 84 17C103 17 117 23.5 127 33'+
    'C108 33 104 45 90 45C78.4 45 74 36 60 36'+
    'C36 36 40 61 17 61C6.5 61-2 55.8-7 50Z')
  const moon=disc(60,60,17.7,A)+l('M48 58Q60 63 72 58',4)
  return sign(2,'M90 81Q84 79 78 82C-5 116 49 159 99 137M235 95Q243 91 253 78',
    rep(2,i=>g(i*180,rim+crest))+moon,-16,.99)
}

// Umbriel. The spirit sits on the far edge of the full moon and leans towards Wunda.
function umbriel(){
  return sign(6,'M97 110C39 123 26 61 89 65Q101 65 119 70M231 117Q236 121 243 128',
    p('M34 44C21 17 50-3 75 4Q89 8 96-3Q98 9 93 15C109 29 101 49 124 47Q116 62 104 57Q108 72 121 73C102 85 83 74 76 58Z')+
    p('M42 30C43 10 77 6 81 31C81 48 37 48 42 30Z',W)+
    l('M49 27Q52 32 57 29M67 28Q71 33 75 28',4,R)+
    l('M97 36Q99 49 107 52',3.6)+
    disc(48,83,45,W)+disc(48,83,41)+
    g(-14,oval(41,73,18,9,W)+oval(41,73,10,4),41,73)+
    dot(69,88,5.2)+dot(60,99,3)+
    l('M15 87Q18 107 38 114',4.6)+
    p('M51 35C49 38 35 44 35 50C35 65 58 65 58 50C58 42 52 40 51 30Z',W)+
    p('M51 35C49 41 39 45 39 50C39 60 54 60 54 50C54 44 51 41 51 34Z',A)+
    p('M85 44Q66 46 69 65C71 75 84 73 86 65L90 49Z',W)+
    p('M87 42Q74 46 73 61C73 69 82 70 82 60Q83 55 94 52Z')+
    star(13,16,11,R),4,1.02,159,99)
}

module.exports={
  keyframe:daphnis(),

  // Mira. A single star expands in a soft, almost closed envelope.
  lantern:sign(4,'M108 87Q42 95 45 136C48 171 86 157 115 146M218 84L229 76',
    p('M60 106C52 102 15 73 15 50C15-3 105-5 105 50C105 75 69 102 60 106Z')+
    star(60,50,32)+l('M30 43Q33 28 48 25',4)+
    l('M8 70Q17 96 49 112M111 64Q103 97 70 112',4.5,R)+dot(109,27,4,R),4,1.03),

  // Crux. Four points on one tilted piece of sky above a bevelled glass edge.
  stained:sign(2,'M105 85Q95 74 78 82C-5 123 60 157 110 137M222 97Q242 92 253 78',
    disc(58,50,45)+g(31,l('M58 19V83M28 47H90',4.8)+
      star(58,19,12)+star(58,83,10)+star(28,47,10)+star(90,47,10)+
      dot(58,47,5.8),58,50)+
    l('M9 112L113 69',11)+
    p('M-2 115L119 65L97 93L65 100L80 90Z')+
    p('M38 115L101 96L85 110Z',A),0,1.03,161,101),

  // Alcor. Two unequal lights are held by a shallow crescent.
  scope:sign(12,'M94 100C46 90 18 153 85 155Q105 156 121 150M234 70Q264 58 259 54',
    p('M3 29C31 101 95 87 114 16C136 95 70 122 31 98C6 82-3 58 3 29Z')+
    l('M19 74Q34 95 57 96',4.4)+star(74,38,25,A)+star(37,53,13,R)+
    dot(43,19,4.4,R)+p('M45 115L66 91L88 115Z',W)+p('M52 115L66 99L79 115Z'),-4,1.02,157,97),

  // Alnair. The incoming beam, refracting edge and fan share one axis.
  prism:sign(9,'M120 59C63 33 23 72 76 98Q81 100 87 101M218 143Q230 146 244 147',
    p('M13 105L56 8Q58 4 61 8L103 105Z')+
    p('M57 25L30 92L51 68L58 75Z',W)+l('M19 55L63 57L78 62',4,R)+
    star(9,55,12,R)+
    p('M64 61L116 27L128 90Z',W)+
    p('M66 58L113 25L117 40ZM72 61L123 54V65Z')+
    p('M70 66L118 78L115 91Z',A)+
    l('M34 114H92',4.6,R),-3,.98,156,100),

  // Tethys. The vault is lifted clear of the two ice caps.
  press:sign(7,'M95 105C63 126 41 182 103 154L107 152M202 50Q224 42 253 51',
    p('M1 57C17-11 104-11 120 57C86 13 36 13 1 57Z')+
    p('M-4 101L28 42L55 70L39 83L52 91L38 105Z M122 102L93 44L65 68L82 81L64 105Z')+
    p('M12 85L29 53L42 68L30 63L26 72L24 69ZM110 85L92 54L78 70L91 64L96 71L98 67Z',W)+
    p('M60 72L52 81L72 88L41 118L57 92L42 85Z',A)+star(60,56,10,A),0,1.04),

  // Ersa. The inverted moon is a paper cut in the suspended drop.
  scroll:sign(17,'M92 124Q25 123 63 87Q75 73 110 64M206 56Q254 52 270 85',
    p('M1 96C31 70 23-7 116 26C83 24 74 65 48 81Q24 96 1 96Z')+
    l('M26 80Q49 40 77 32M45 56L49 39M38 66L57 61',4.5)+
    p('M97 36C103 53 120 71 116 88C112 116 69 116 67 88C65 68 84 54 97 36Z',A)+
    p('M78 91C78 69 102 64 107 84Q92 76 78 91Z',W)+
    star(99,95,5.7)+l('M38 104l12 -8',4.5,R),-8,1.07,155,100),

  // Circinus. The hinge pivots over two intersecting construction arcs.
  folio:sign(5,'M91 110Q36 105 63 87Q81 73 119 62M205 66Q246 61 270 85',
    p('M12 105L14 76L47 23L60 34L31 88ZM60 34L73 23L106 76L108 105L89 88Z')+
    l('M60 15V-3',11,R)+disc(60,26,24,W)+disc(60,26,20)+dot(60,26,8.5)+
    l('M30 98Q49 76 90 76M30 76Q71 77 90 98',5.5,R)+
    disc(60,82,10,W)+disc(60,82,6.7,A)+l('M17 114Q60 102 103 114',5.2,R),7,1.03),

  // Nix. The hollow moon stays in shadow in both palettes.
  ink:sign(23,'M49 150C60 115 77 91 106 82M220 63Q247 54 272 73',
    disc(61,46,43)+disc(52,52,36,W)+ring(52,52,35,5,R)+
    star(32,27,17,W)+star(32,27,12,A)+p('M1 90L59 84L110 90L78 97H16Z')+
    l('M31 104H78M53 113H68',5.5,R)+l('M84 94H106M81 104H88',4.5,A),-5,1.07),

  archive:umbriel(),
}

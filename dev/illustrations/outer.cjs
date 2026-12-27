'use strict'
const {sign,R,A,W,p,l,disc,dot,ring,star,box,oval,g,rep}=require('./project/pen.cjs')

module.exports={
  // Aegaeon. The little blue moon follows its own outer arc.
  aegaeon:sign(6,'M94 111C39 117 20 61 89 65Q101 66 118 70M216 109Q229 118 243 128',
    g(-25,oval(65,55,64,17,R,6)+
      disc(65,53,45,W)+disc(65,53,41)+
      l('M33 35Q63 43 97 34',4.8)+
      l('M16 65.94A64 17 0 0 0 114 65.94',15.5,W)+
      l('M1 55A64 17 0 0 0 129 55',6,R)+
      l('M-6 79Q15 96 47 99',4.5,A)+disc(10,89,14,W)+disc(10,89,10,A)+star(9,88,5.6),62,54),
    0,1,159,99),

  analemma: ['custom', require('../identities/analemma.cjs').illustration],

  // Antlia. The feather is suspended in the clear part of the bell.
  antlia:sign(1,'M88 118C45 125 18 65 70 65Q83 65 98 67M222 105Q260 116 273 132',
    box(-1,94,121,13,5)+box(6,106,14,7,2)+box(95,106,14,7,2)+
    l('M69 83Q81 85 81 72L81 66H90',6,R)+
    p('M2 91V57A34 34 0 0 1 70 57V91Z')+
    p('M10 84V57A26 26 0 0 1 62 57V84Z',W)+
    disc(36,17,7)+
    p('M18 77L23 67Q22 54 34 48L34 54L39 45L49 40Q54 54 47 60L41 60L44 64Q39 70 27 70L22 79Z',A)+
    l('M25 69L42 53',3.3)+
    box(86,35,27,57,4)+l('M99 35V10',7,R)+box(77,4,43,12,5)+
    l('M95 47V67M96 80H103',4),-5,1,157,96),

  // Arrokoth. Two lobes meet at a bright, curved seam.
  arrokoth:sign(23,'M49 150Q63 115 94 98M236 72Q251 80 272 73',
    g(-32,p('M3 49C10 22 63 17 74 42C90 14 140 32 129 65C121 92 90 91 70 78C41 102-8 88 3 49Z')+
      p('M73 40Q62 59 72 79C55 72 58 46 73 40Z',W)+
      oval(31,60,14,10,W)+oval(33,62,8,4.6)+oval(102,51,11,7,W)+
      l('M15 45Q28 33 46 37M100 77Q116 76 120 60',4.1)+dot(51,70,4),65,57)+
    g(32,box(-2,33,23,7,2,A)+box(6,28,8,17,2,A),10,36)+
    l('M5 23L-6 15',3.8,A),1,1.03,157,101),

  // Hippocamp. The tail and the blue wave curl the same way.
  hippocamp:sign(4,'M95 93Q45 101 45 136Q45 167 108 138M214 94Q224 86 229 76',
    p('M60 11Q82 5 88 28L109 32L107 45L85 42Q74 53 60 43C46 59 76 72 69 96C64 122 21 121 21 94C21 74 46 73 48 87C48 94 41 98 37 93Q34 89 32 94C33 105 53 104 52 91C52 78 25 68 29 40L14 34L22 25L14 10L32 16L37 1L48 12L55 0Z')+
    p('M32 53L12 51L19 67L39 74Z')+dot(76,25,4.6)+
    l('M52 24Q35 40 49 58M37 68L46 64M51 79L57 75',4)+
    p('M76 58C121 44 131 106 71 114C105 97 111 64 76 58Z',A)+
    dot(114,17,4.5,A)+dot(104,6,2.8,A),-5,1.03,161,102),

  // Ijiraq. A blade of rings cuts across the faceted lower limb.
  ijiraq:sign(9,'M105 51C66 29 30 73 76 98Q84 103 95 108M225 138L244 147',
    p('M13 44L40 10L82 12L107 35L114 73L91 105L51 111L17 86Z')+
    p('M24 42L45 18L68 20L52 26L44 36ZM68 34L83 19L103 38L84 31Z',W)+
    dot(57,40,4.2)+
    p('M-9 96Q58 40 129 35L129 55Q64 68-8 119Z',W)+
    p('M-2 98Q67 44 126 41Q62 58-2 112Z')+star(107,101,9,A),-2,1.01),

  // Methone. Nested ellipses pick up the blue shadow on the egg-shaped moon.
  methone:sign(5,'M88 110Q36 108 63 87Q75 77 92 70M224 63Q251 65 270 85',
    g(26,l('M39 10C-2 28-4 104 50 115M80 9C126 28 118 105 74 114',5.3,R)+
      l('M21 7Q-12 37 0 80M105 16Q138 53 111 98',4.6,R)+
      oval(62,61,36,47,A)+oval(56,56,35,45)+
      l('M32 46Q34 25 53 22',4.6),60,60),-1,.98),

  // Neso. A red moon on the far end of an eccentric orbit.
  neso:sign(12,'M94 89C38 85 16 153 85 155Q98 156 112 151M227 78Q269 65 259 54',
    g(-16,disc(79,51,39)+
      l('M41 35Q77 46 117 36M39 54Q76 65 120 53M46 72Q83 82 112 73',5)+
      p('M72 4C26 2-1 35 0 72Q9 25 72 4Z')+
      l('M18 96Q54 123 99 99',5,R)+
      disc(14,86,15)+star(14,86,8),60,60),6,1.04,160,103),

  // Noctua. The brows carry through into the flight feathers.
  noctua:sign(17,'M79 126Q29 115 63 87Q79 75 87 70M239 63Q258 62 270 85',
    p('M61 114L41 95Q9 91-4 60L17 68Q-5 50-7 12Q6 35 36 42L30 26L49 36Q59 31 71 36L90 26L84 42Q117 30 127 12Q126 48 103 68L124 60Q111 91 79 95Z')+
    p('M27 47L56 56Q61 57 62 63Q65 57 70 55L94 45L85 70Q81 82 66 74L60 84L53 74Q37 81 33 65Z',W)+
    disc(45,64,7)+disc(76,64,7)+dot(43,63,2.1)+dot(74,63,2.1)+
    l('M7 39Q14 51 24 57M111 41Q103 52 96 55M18 77L34 85M101 77L85 85',4.2)+
    p('M55 76L60 86L66 76L60 71Z',A),-2,1.04,161,96),

  // Quadrans. A weighted arm pivots at the corner of the scale.
  quadrans:sign(7,'M102 106C47 133 50 177 103 154L108 152M212 46Q230 42 253 51',
    g(-14,p('M9 10H113A104 104 0 0 1 9 114Z')+
      p('M20 20H90A82 82 0 0 1 20 90Z',W)+
      rep(7,i=>g(10+i*11,l('M'+(i%2?98:94)+' 10H106',4.5),9,10))+
      l('M18 20L69 66',6,R)+dot(18,19,13,W)+dot(18,19,9,A)+star(38,63,8,R),
      54,54),0,1.01,161,99),

  // Rangifer. Branching antlers and a lifted foreleg define the silhouette.
  rangifer:sign(11,'M49 150Q63 115 94 99M221 84Q249 89 272 73',
    p('M3 52L19 58C32 45 63 67 72 46L83 31L100 35L114 46L109 54L93 50Q89 76 74 79L48 79L29 75L10 80L12 65Z')+
    p('M18 70L35 75L15 91L8 118H0L4 88ZM28 73L39 71L42 91L59 109L52 114L30 96ZM61 72L73 76L71 116H62ZM71 71L99 80L94 104L87 102L88 86L68 83Z')+
    p('M84 38L62 30Q64 44 79 46Z')+dot(96,41,3.3)+
    l('M88 35L67 14L64 1M71 17L50 12L45 4M79 24L80 8M92 34L103 14L102 0M101 18L117 10L119 4M109 14L109 7M94 27L91 12',5.5,R)+
    l('M24 64C39 58 51 73 70 60',4.3)+dot(84,58,2.8),-5,1.02,161,102),

  // Reticulum. A sight rather than a handheld lens, with a decentered target.
  reticulum:sign(8,'M52 119C28 82 60 63 99 66L119 69M215 126Q245 144 245 151',
    p('M39 49L4 84L30 115L67 85Z')+l('M14 82L36 64M21 88L35 75',4.3)+
    disc(72,49,49,W)+ring(72,49,40,11,R)+
    l('M32 57H109M65 11V90',4.4,R)+
    l('M44 32H55M88 23V42M88 69V79',3.3,R)+
    disc(65,57,15,W)+disc(65,57,11,A)+star(65,57,6),-10,1.02,158,103),

  // Selam. The contact binary follows a much larger, faceted primary.
  selam:sign(2,'M100 88Q90 77 78 82C-5 124 59 155 88 145M231 94Q243 89 253 78',
    p('M27 33L51 9L90 6L118 26L125 56L98 84L65 77L46 58Z')+
    p('M40 32L57 16L84 15L65 28L57 29ZM86 27L114 35L112 55L93 74L96 44Z',W)+
    l('M46 41L71 44L85 67M71 44L81 35',4.4)+
    p('M26 80C48 58 75 85 60 104Q49 119 28 107C8 123-11 104-4 88Q3 72 26 80Z')+
    l('M27 83Q33 94 28 104',4.5)+star(45,94,8)+dot(10,95,4)+
    l('M72 106Q96 100 110 86',4.4,A),-5,1.01,160,103),
}

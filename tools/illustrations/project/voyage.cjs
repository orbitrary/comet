'use strict'
const {sign,R,A,W,p,l,disc,dot,star,box,oval,g}=require('./pen.cjs')

module.exports={
  // Telesto. The two leaves of the shutter follow the round dome.
  station:sign(10,'M96 128C63 136 32 123 50 99Q68 77 113 68M219 56Q250 54 267 72',
    disc(85,36,28)+star(84,34,11)+
    l('M5 77Q8 27 53 24L59 77 M76 77L95 48Q112 61 114 77',11)+
    p('M5 77Q8 27 53 24Q35 41 36 77ZM41 77Q41 45 53 32L59 77ZM76 77L95 48Q112 61 114 77Z')+
    box(8,82,104,23,4)+l('M21 93H46M83 93H99',5)+dot(68,93,3)+
    l('M4 112H116',5,R),0,1.04),

  // Auriga. The train emerges along one blue curve.
  train:sign(5,'M90 110Q38 117 63 87Q79 67 110 56M224 48Q249 53 270 85',
    p('M2 83C3 68 21 41 34 31C52 18 93 9 115 8L119 60Q74 62 25 95Q12 103 5 95Q2 91 2 83Z')+
    p('M18 65Q27 46 41 37Q50 32 68 28L53 50Q36 55 18 65Z',W)+
    p('M65 47L77 26L91 23L88 41ZM94 40L97 22L109 20L110 37Z',W)+
    l('M6 80Q48 56 117 48',5)+dot(16,87,4.2)+dot(31,80,4.2)+
    p('M17 114Q50 75 117 67C72 81 59 95 48 114Z',A)+star(17,30,9,R),1,1.04),

  // Carina. A reflected star at the tip of a paddle.
  canoe:sign(20,'M53 109C32 78 69 67 99 66L103 65M226 112Q257 137 245 151',
    p('M-6 52Q39 73 125 43Q118 83 74 89Q14 98-6 52Z')+
    l('M20 74Q46 83 92 69',4.4)+
    g(-26,box(46,20,14,65,4,W)+box(49,22,8,56,3)+
      box(43,70,20,40,7,W)+box(46,73,14,34,5,A)+l('M47 22H60',6,R),52,61)+
    star(91,23,16,R)+dot(18,30,4,R)+
    l('M20 98H47M27 107H40M84 94H106',4.5,R)+star(91,104,7,A),-5,1.04,161,99),

  // Halimede. A natural arch and the bend of the stream frame the same sun.
  bridge:sign(0,'M99 103C42 90 14 153 85 155Q105 156 120 148M218 84Q278 57 259 54',
    l('M9 49Q41 3 98 18',4.5,R)+star(98,18,11,A)+
    p('M-2 99L9 60L34 38L76 29L106 39L122 86L96 89C88 36 24 48 24 95Z')+
    p('M18 77L23 59L45 44Q26 57 18 77ZM94 46L106 51L115 77Z',W)+
    p('M40 89A23 23 0 0 1 86 83L64 88Z')+
    p('M13 117L70 100L48 96L99 89L73 96L98 99L51 116Z'),-4,1.02,160,99),

  // Rasalas. The steps narrow toward the star in the pass.
  boots:sign(18,'M102 108C44 120 29 59 89 65Q103 66 113 70M209 110Q229 123 243 128',
    star(75,21,21,R)+dot(43,21,4,A)+
    p('M-2 104L24 69L42 61L55 43H84L94 55L120 108L-2 112Z')+
    p('M64 49H82L80 54H60ZM57 59H78L75 65H51ZM47 70H73L70 77H39ZM35 82H68L63 90H26ZM19 96H60L55 105H9Z',W)+
    p('M86 54L109 101L88 85Z',W),-4,1.04,159,93),

  // Pavo. Three separate trails originate at the crown of the tent.
  tent:sign(13,'M99 100C39 117 18 65 70 65Q83 65 92 69M206 90Q257 106 273 132',
    l('M60 63Q45 21 15 26M60 62Q64 21 48 10M60 62Q80 13 107 21',5.7,R)+
    star(15,26,14,R)+disc(48,10,10,W)+star(48,10,12,A)+star(107,21,15,R)+
    p('M2 109L58 52Q61 49 64 53L118 110H45L62 70L36 110Z')+
    p('M63 75L92 110H56Z',W)+p('M65 90L82 110H62Z')+
    l('M9 117H105',4,R),0,.99,161,92),

  // Pallene. The fractures in the ring continue in the drifting ice.
  igloo:sign(4,'M103 87Q42 95 45 136C45 165 73 159 95 148M224 81L229 76',
    p('M30 90C-12 42 39-22 95 12L84 26C46 6 14 48 38 82Z')+
    p('M104 21Q118 35 114 57L102 54L93 36ZM114 65Q111 86 91 96L85 88L101 61Z')+
    star(64,53,20,A)+
    p('M-3 95L46 78L79 90L34 105L49 94ZM50 110L88 97L121 105L82 116Z'),-4,1.03),

  // Thalassa. The stream leaves the lower edge of the moon and feeds the vortex.
  well:sign(11,'M49 150C60 114 85 77 132 66M214 74Q249 84 272 73',
    disc(77,30,29)+l('M55 29Q69 44 99 30',4.5)+
    p('M78 48C90 73 35 58 16 81C9 91 30 106 82 100C33 117-6 101 0 81C5 62 61 62 66 49Z')+
    p('M26 82C53 61 124 60 122 85C120 105 82 120 23 114C72 110 117 95 104 82Q88 67 26 82Z')+
    oval(62,89,29,7.7,A)+oval(69,90,14,3.4,W),-6,1.05,160,103),

  // Denebola. Two tapered bands fold back into a lion's tail.
  windmill:sign(16,'M84 101Q46 111 45 136Q45 166 110 136M224 80L229 76',
    disc(39,44,32)+star(41,42,21)+
    p('M60 18C125-4 153 89 9 119C95 80 114 19 60 18Z')+
    p('M76 45Q79 36 76 32Q102 63 9 97C63 72 69 64 76 45Z')+
    l('M89 96Q104 89 111 77',4.8,R)+star(115,59,13,W)+star(115,59,9,A),-5,1.06,161,96),

  // Portia. Two projecting harbour arms frame the channel.
  harbor:sign(5,'M94 111Q34 116 63 87Q75 75 97 67M223 65Q245 57 270 85',
    disc(60,42,19.5)+l('M47 44Q60 51 73 43',4)+
    p('M-2 91L11 76L15 49H27L33 74L46 74L14 112H-2ZM122 87L109 73L105 49H93L87 74L74 74L106 110H122Z')+
    box(10,32,21,13,3)+p('M6 31L20 20L36 31Z')+
    box(88,32,22,13,3,A)+p('M84 31L99 20L114 31Z',A)+
    p('M41 117L65 94L52 86L62 73L78 93L65 117Z')+
    l('M7 95L17 86M103 83L115 95',4.2),0,1.01,160,96),
}

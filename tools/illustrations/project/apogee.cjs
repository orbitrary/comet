'use strict'
const {sign,R,A,W,p,l,disc,dot,star,g}=require('./pen.cjs')

module.exports={
  // Sadr. The star opens a diagonal channel through two banks of dust.
  beacon:sign(18,'M90 105C37 108 30 65 89 65L93 65M208 102Q228 114 243 128',
    p('M-3 107C45 79 4-2 124 17C86 22 107 69 75 78Q49 87-3 107Z')+
    p('M14 118C80 92 96 87 101 48C104 36 109 33 120 31Q92 61 113 99Q91 91 89 83Q70 110 14 118Z')+
    p('M-4 110C39 82 48 71 61 48Q62 87-4 116Z',W)+
    star(62,52,29)+dot(62,52,5.5,A)+l('M70 24Q78 21 86 22',3.9),-4,1.04,157,101),

  // Proteus. The signal meets a single facet on the left of the moon.
  radar:sign(7,'M90 111C33 146 56 176 103 154M205 45Q232 41 253 51',
    p('M42 25L81 8L118 29L124 66L94 99L55 91L37 60Z')+
    l('M43 26L84 47L114 31M84 47L78 86M84 48L103 62',4.7)+
    p('M66 27L81 18L99 29L85 26Z',W)+
    l('M11 63Q23 68 23 84M16 51Q34 58 35 86',5,A)+
    p('M-2 80Q-6 100 24 98Z M6 99L4 111H24L14 99Z')+dot(11,76,4,R),-6,.98,161,98),

  // Aquila. A triangular sail cups a single ray of light.
  kite:sign(1,'M95 105C53 113 18 65 70 65Q79 65 89 66M211 104Q260 113 273 132',
    disc(91,31,26)+l('M77 21Q84 14 95 15',4.4)+
    p('M-4 17Q49 59 125 43Q70 79 42 122Z',W)+
    p('M-1 27Q54 62 116 49Q57 81 42 118Q38 75-1 27Z')+
    p('M14 39L53 64L43 107L59 69L102 55L57 59Z',W)+
    l('M8 92L25 79M15 102L30 90',4.5,A),-5,1.05),

  // Despina. The parachute and the crescent share the same curve.
  capsule:sign(22,'M103 125C50 136 32 124 50 99Q63 83 79 75M231 55Q246 54 267 72',
    p('M99 2A20 20 0 1 1 103 38Q123 20 99 2Z')+
    g(-8,l('M2 57L38 94M32 52L44 92M69 54L56 92M99 55L63 94',4.7,R)+
      p('M-1 58C0-2 95-9 101 56Q85 42 68 55Q48 42 31 55Q16 43-1 58Z')+
      l('M29 52Q30 23 48 13Q68 18 70 52',4.8)+
      p('M28 110L35 90Q49 85 64 90L71 110Q50 124 28 110Z')+
      dot(49,101,7)+dot(49,101,4,A),50,55),0,1.03,158,103),

  // Mirach. The two tails end in the fork of a flooded valley.
  comets:sign(17,'M96 109Q38 119 63 87Q81 65 103 61M199 52Q254 53 270 85',
    p('M93 1Q80 25 49 67C25 96-9 64 15 43Q27 33 93 1Z')+
    star(30,57,15)+l('M46 44L69 23',4)+
    p('M120 32L79 82C63 97 46 78 61 66Z',A)+star(71,75,8)+
    p('M-3 74L45 92L104 88L64 101L28 118L44 101Z')+
    dot(100,72,4,R),1,1.02,161,99),

  // Helike. Matching edges still belong to one round, broken moon.
  meteorite:sign(0,'M94 81C38 77 19 154 85 155M220 73Q273 54 259 54',
    p('M5 77C-15 28 36-9 81 14L52 38L59 54L35 59L27 83Z')+
    p('M94 23C132 58 110 107 61 109L38 102L45 71L75 63L67 41Z')+
    l('M19 51Q25 23 54 22M103 60Q102 81 86 91',4.7)+
    p('M87 7L97 1L100 12L94 16Z M116 77L125 75L128 84L119 89Z M5 90L15 102L0 104Z')+
    p('M22 86L38 76L47 91L33 109L16 100Z',W)+p('M23 90L33 84L41 95L32 105L21 99Z',A)+
    dot(9,113,3.6,R),5,1.01),

  // Dione. Snow cornices and the eastern crescent share one rising contour.
  moonrise:sign(6,'M111 104C50 111 25 61 89 65L118 68M217 106Q237 121 243 128',
    p('M48 4C106 20 85 81 37 87C103 101 135 3 48 4Z')+
    star(47,37,14,A)+
    p('M-3 94L30 54L47 75L68 48L84 68L103 55L124 99Z',W)+
    p('M-3 100L30 63L41 76L66 59L84 86L102 68L122 109L19 111Z')+
    p('M5 99L30 70L36 79L29 77ZM34 101L66 68L77 87L65 79L57 90L56 83ZM83 99L102 77L110 94L101 87Z',W),
    -6,1.03,158,95),

  // Metis. Particles follow the dust arc along the inclined horizon.
  gravity:sign(14,'M89 85Q85 79 78 82C-5 124 59 156 89 142M212 105Q242 91 253 78',
    disc(53,40,33)+disc(49,36,24,W)+
    l('M8 96Q42 22 107 15Q127 13 107 44',11,W)+
    l('M8 96Q42 22 107 15Q127 13 107 44',4,A)+
    p('M-4 112Q80 95 123 44L119 79L66 99L113 89L106 112Z')+
    dot(37,89,4.7,R)+dot(71,78,4.7,R)+dot(95,58,3.8,R),-4,1.02,156,98),

  // Helene. Only this identity uses two equal fields. Both continue in the reflection.
  equinox:sign(5,'M108 112Q32 125 63 87Q77 73 107 67M214 65Q254 61 270 85',
    p('M60 4A43 43 0 0 0 60 90ZM60 94H20L60 108ZM60 111H43L60 119Z')+
    p('M60 4A43 43 0 0 1 60 90ZM60 94H100L60 108ZM60 111H77L60 119Z',A)+
    l('M12 47H108',4.5)+star(60,47,16)+
    l('M2 47H11',4.5,R)+l('M109 47H118',4.5,A),0,1.02),

  // Perdita. The hollow of a carved stone clock gives the pendulum room.
  pendulum:sign(8,'M52 119C19 72 63 61 99 66L102 66M224 124Q245 144 245 151',
    p('M42 7C-17 63 93 112 118 45C116 116 30 133 7 73Q-4 32 42 7Z')+
    l('M60 8L71 66',5.5,R)+star(59,10,12,R)+
    disc(70,62,14,A)+star(70,62,7)+
    l('M23 80l6 -6M43 94l3 -8M65 98v-8M86 89l-4 -6M102 75l-5 -3',4.3),
    1,1.08,161,99),
}

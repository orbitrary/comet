'use strict'
const {R,W,p,l,dot,disc,oval,ring,box,transform,g,tr,rep,gear,star}=require('./primitives.cjs')
module.exports=['Access and protection','Zugang und Schutz',[
  ['shield','Protected','Geschützt',22,
    p('M60 4Q81 18 108 19V49Q108 94 60 116Q12 94 12 49V19Q39 18 60 4Z')+l('M34 57 53 76 86 41',9),-6],
  ['key','Key','Schlüssel',11,
    disc(15,60,21)+disc(32,44,20)+disc(32,76,20)+disc(39,60,20)+
    box(42,50,87,20,5)+box(58,44,10,32,3)+
    p('M87 64H128V90H115V80H105V89H90Z')+
    star(26,60,18)+dot(26,60,7)+
    l('M76 57H119',4)+l('M10 49Q6 51 5 56M27 33Q32 30 37 33',3.5),-37,1.04,
    {x:161,y:97,path:'M49 150C67 140 70 105 99 94M243 88Q260 87 272 73'}],
  ['fingerprint','Fingerprint','Fingerabdruck',11,
    l('M25 21C51-4 93 5 105 38M12 82C17 62 8 44 31 26Q42 18 55 18M68 19Q98 25 99 59Q100 71 109 79M23 95Q30 76 29 57C30 24 79 16 87 53Q89 76 102 91M35 105Q44 78 42 57C43 37 74 34 75 58Q76 86 92 103M48 110Q55 86 54 60C54 52 63 52 63 60Q64 88 78 111M60 114L62 99',6,R),-10],
  ['safe','Safe','Tresor',10,
    box(6,13,108,90,10)+box(15,22,90,72,6,W)+box(20,27,80,62,3)+box(17,107,19,7,2)+box(84,107,19,7,2)+
    ring(56,58,18,5)+dot(56,58,5)+rep(3,i=>g(i*120,l('M56 41V58',4),56,58))+box(86,45,6,26,3,W)],
  ['incognito','Incognito','Inkognito',1,
    p('M23 46 35 15Q37 10 43 12L60 17 77 12Q83 10 85 15L97 46Z')+box(2,51,116,11,5)+
    disc(32,90,23)+disc(88,90,23)+l('M53 88Q60 82 67 88',7,R)+l('M20 88Q21 80 29 78M76 88Q77 80 85 78',4.5),-9],
  ['otp','One-time passcode','Einmalcode',7,
    box(24,2,72,116,13)+box(30,18,60,78,3,W)+dot(60,106,5)+l('M54 10H66',4)+
    box(1,32,118,50,12,W)+box(4,36,112,42,9)+rep(4,i=>tr(21+i*26,57,rep(3,j=>g(j*60,l('M0-8V8',4.3),0,0)))),8],
  ['seal','Verified','Geprüft',16,
    rep(12,i=>g(i*30,disc(60,20,15)))+disc(60,60,47)+ring(60,60,36,5)+gear(60,59,25,W)],
  ['identity','Staff pass','Dienstausweis',17,
    box(17,24,86,92,10)+box(38,32,44,13,6,W)+box(49,4,22,36,6)+dot(60,16,5)+
    dot(60,64,12)+p('M39 91Q41 79 60 79Q79 79 81 91Z',W)+l('M43 103H77',5),-10],
  ['umbrella','Umbrella','Regenschirm',3,
    p('M2 66A58 54 0 0 1 118 66Q103 52 89 66Q74 52 60 66Q46 52 31 66Q17 52 2 66Z')+
    l('M31 63Q33 27 60 12Q87 27 89 63',5)+l('M60 5V13M60 68V99A14 14 0 0 1 32 99',6,R),12],
  ['buoy','Life buoy','Rettungsring',5,
    ring(60,60,55,4,R)+ring(60,60,37,29,R)+rep(4,i=>g(90*i,p('M48 9 72 9 66 40 54 40Z',W)))+dot(60,60,22),-23],
  ['gate','Entrance','Eingang',23,
    p('M16 107V50A44 44 0 0 1 104 50V107H80V52A20 20 0 0 0 40 52V107Z')+l('M7 111H113',7,R)+
    l('M20 65H36M84 65H100M55 25 50 7M65 25 70 7',4)+l('M47 70H73M61 58 73 70 61 82',6,R)],
  ['ticket','Ticket','Eintrittskarte',5,
    p('M10 24H110Q118 24 118 32V48A12 12 0 0 0 118 72V88Q118 96 110 96H10Q2 96 2 88V72A12 12 0 0 0 2 48V32Q2 24 10 24Z')+
    gear(47,59,23,W)+l('M83 24V96',5,W,'6 10'),-21],
  ['compartment-doors','Compartment doors','Schotttüren',5,
    tr(-3,-1.5,g(-6,p('M3 109V44Q3 13 32 8H88Q117 13 117 44V109Z')+p('M15 109V44Q15 21 36 20H84Q105 21 105 44V109Z',W)+
      p('M21 109V42Q21 27 36 27H57V109ZM63 109V27H84Q99 27 99 42V109Z')+box(29,38,21,17,5,W)+box(70,38,21,17,5,W)+
      box(45,67,6,16,3,W)+box(69,67,6,16,3,W)+box(0,104,120,8,2))),0,0.887],
  ['custody-capsule','Custody capsule','Versiegelte Transportkapsel',15,
    tr(0,-0.5,g(25,box(20,1,80,118,36)+l('M23 32H97M22 84H98M46 20Q51 13 62 13',4)+box(42,49,36,26,6,W)+ring(60,50,10)+
      disc(60,60,5)+l('M60 60V67',4,R))),0,1.043],
  ['grounding-clamp','Grounding clamp','Erdungsklemme',11,
    tr(4,0,g(-6,p('M17 51L93 12Q105 6 115 18L101 33 94 30 88 42 79 38 57 59 23 69Z')+
      p('M23 50L60 66 86 55 94 62 103 51 115 62 97 82Q92 86 84 85L15 71Z')+l('M23 61L4 53M23 61L6 79',13,R)+
      l('M6 80C3 110 60 118 92 100',6,R)+dot(30,60,13)+disc(30,60,7)+l('M48 43L71 31',4))),0,1.068],
  ['hazard-beacon','Hazard beacon array','Reihe von Warnleuchten',20,
    tr(-1,2,g(-10,p('M27 86V54A34 34 0 0 1 95 54V86Z')+box(17,91,88,16,5)+box(27,110,68,6,3)+l('M61 36V57',8)+
      dot(61,72,5)+l('M38 52Q38 41 46 37',4)+l('M13 57H2M20 31L8 22M109 56H122M103 31L115 21M61 10V-2',6,R))),0,0.976],
  ['mechanical-override','Mechanical override','Mechanische Notbetätigung',4,
    tr(-4,0,g(-5,p('M9 96A51 51 0 0 1 111 96Z')+box(3,100,114,12,4)+rep(3,i=>g(-73+29*i,l('M60 54V61',4),60,96))+
      g(56,l('M60 54V61',4),60,96)+g(78,l('M60 54V61',4),60,96)+l('M61 87L96 23',21)+l('M61 87L96 23',11,R)+disc(96,23,17)+
      l('M89 18Q92 13 97 14',4)+dot(61,87,13)+disc(61,87,8))),0,1.035],
  ['quarantine-bay','Quarantine bay','Quarantänebereich',16,
    tr(0,1.5,g(-8,box(5,6,110,105,14)+box(15,35,90,66,8,W)+p('M23 51H36L50 68 36 85H23L37 68Z')+
      tr(22,0,p('M23 51H36L50 68 36 85H23L37 68Z'))+tr(44,0,p('M23 51H36L50 68 36 85H23L37 68Z'))+l('M42 20H78',4)+
      dot(24,20,4)+dot(96,20,4))),0,0.942],
  ['radiation-sash','Radiation warning sash','Warnband für Strahlung',0,
    tr(-2,3.5,g(-4,p('M17 48L103 48 114 108 90 98 72 118 60 67 45 118 29 99 4 106Z')+dot(60,43,48)+disc(60,43,43)+
      dot(60,43,7)+rep(3,i=>g(120*i,p('M49 49L31 60A34 34 0 0 1 31 26L49 37A13 13 0 0 0 49 49',W),60,43)))),0,0.976],
  ['safety-tether','Safety tether','Sicherungsleine',8,
    tr(16,2,g(36,p('M29 33A31 31 0 0 1 91 33L89 49H77L79 33A19 19 0 0 0 41 33L50 87A13 13 0 0 0 76 87L77 70H89L88 87A25 25 0 0 1 38 87Z')+
      box(72,40,22,34,4)+l('M76 49H90M76 57H90M76 65H90',3)+l('M43 95Q32 125 0 105',8,R))),0,0.952],
  ['sampling-barrier','Sampling barrier','Absperrung bei der Probenahme',17,
    tr(-1.5,0,g(-7,l('M27 35L15 110M93 35L105 110M6 110H24M96 110H114',9,R)+box(2,31,116,41,6)+
      l('M12 72L37 31M44 72L69 31M76 72L101 31',9)+disc(25,15,12)+disc(95,15,12)+dot(25,15,5)+dot(95,15,5))),0,0.96],
  ['signal-checkpoint','Signal checkpoint','Kontrollpunkt mit Signal',11,
    tr(0.5,-2.5,g(-4,box(3,8,54,104,20)+dot(30,35,15)+dot(30,84,15)+disc(30,84,9)+l('M23 36L29 41 38 29',4,R)+
      p('M67 52Q83 48 93 39Q103 48 119 52Q117 92 93 105Q68 93 67 52Z')+l('M80 70L91 80 106 60',5)+
      l('M69 14Q89 12 100 27M69 26Q77 26 82 31',4,R))),0,1.026],
  ['solar-lockout','Solar lockout','Sperre für die Solaranlage',21,
    tr(-2,-2,g(-8,box(1,11,101,70,6)+l('M2 45H102M34 11V81M68 11V81',4)+box(41,81,18,24,2)+box(24,103,54,8,3)+
      ring(91,74,16,16)+ring(91,74,16,7,R)+box(60,67,63,52,10,W)+box(65,72,53,42,6)+dot(91,90,7)+l('M91 90V101'))),0,0.903],
  ['tool-interlock','Tool interlock','Werkzeugverriegelung',3,
    tr(2.5,5,g(-6,p('M17 9Q39-1 48 13Q56 24 52 38L84 71Q104 67 112 86L92 81 82 94 91 113Q65 118 64 85L33 52Q4 54 4 26L23 34 32 26Z')+
      g(-43,box(48,26,24,69,4))+disc(95,25,17)+rep(8,i=>g(45*i,box(91,3,8,8,1),95,25))+dot(95,25,8)+dot(60,60,15)+
      disc(60,60,9))),0,1.053],
  ['two-hand-reset','Two-hand reset','Rückstellung mit beiden Händen',11,
    tr(0.5,4,g(-5,p('M5 5H43V22Q43 30 54 44C58 51 51 56 45 51L38 44V79C38 91 25 91 25 79V55H15Q5 55 5 43Z')+
      l('M6 20H43M16 42V54M26 42V54',4)+oval(31,93,27,15)+oval(31,91,19,9,W)+box(25,72,13,22,5)+
      transform('translate(120 0) scale(-1 1)',p('M5 5H43V22Q43 30 54 44C58 51 51 56 45 51L38 44V79C38 91 25 91 25 79V55H15Q5 55 5 43Z')+
      l('M6 20H43M16 42V54M26 42V54',4)+oval(31,93,27,15)+oval(31,91,19,9,W)+box(25,72,13,22,5))))],
  ['visor-filter','Radiation visor filter','Strahlenschutzfilter für das Visier',6,
    tr(-2,0.5,g(-12,p('M8 85V61C8-11 110-11 112 61V85L85 108H35Z')+box(3,57,114,27,5)+
      p('M13 48Q60 33 107 48L97 85Q60 103 23 85Z',W)+p('M21 53Q59 41 99 53L91 80Q60 94 29 80Z')+
      l('M35 69L48 56M49 77L73 53M64 80L85 59M39 26Q49 19 62 19',4))),0,0.966],
  ['whitelist-pad','Approved landing pad','Freigegebener Landeplatz',12,
    tr(-6.5,-4,g(-9,oval(60,104,58,21)+oval(60,102,49,13,W)+oval(60,102,38,7)+
      p('M22 16Q44 13 60 1Q76 13 98 16Q95 61 60 77Q25 61 22 16Z')+l('M43 37L57 50 79 26',7))),0,0.96]
]]

'use strict'
const {R,W,p,l,dot,disc,oval,ring,box,g,tr,star,A,rep}=require('./primitives.cjs')
module.exports=['Communication','Kommunikation',[
  ['envelope','Letter','Brief',23,
    box(4,22,112,76,10)+l('M5 26 54 65Q60 70 66 65L115 26M12 95 43 58M108 95 77 58',5),-12],
  ['conversation','Conversation','Gespräch',10,
    p('M44 47H100Q119 47 119 66V79Q119 96 101 96V112L81 96H44Q27 96 27 79V66Q27 47 44 47Z')+
    box(0,8,98,72,27,W)+p('M26 12H68Q93 12 93 37V51Q93 75 69 75H45L19 93V74Q1 69 1 50V37Q1 12 26 12Z')+
    dot(26,43,5.5)+dot(47,43,5.5)+dot(68,43,5.5)],
  ['team','Team','Team',0,
    disc(23,43,16)+disc(97,43,16)+box(1,63,118,32,14)+disc(60,37,26,W)+disc(60,37,21)+
    p('M15 102Q18 57 60 57Q102 57 105 102Z',W)+p('M20 103Q24 62 60 62Q96 62 100 103Z')],
  ['megaphone','Announcement','Durchsage',9,
    p('M5 44H34V80H5Q0 80 0 75V49Q0 44 5 44ZM39 44L89 20V104L39 80ZM14 85H31L44 108H23Z')+
    l('M89 16V108',7,R)+l('M104 62H119M101 42 113 32M101 82 113 92',5,R),-16],
  ['bell','Notification','Benachrichtigung',15,
    p('M22 55A38 38 0 0 1 98 55Q98 78 109 88Q114 94 105 94H15Q6 94 11 88Q22 78 22 55ZM46 99A14 14 0 0 0 74 99Z')+
    disc(60,14,9)+l('M36 58Q36 39 52 33',5)+l('M6 48Q9 28 24 16M114 48Q111 28 96 16',5,R),12],
  ['translation','Translation','Übersetzung',4,
    p('M10 15H64Q74 15 74 25V73Q74 83 64 83H34L12 100V83H10Q0 83 0 73V25Q0 15 10 15Z')+
    l('M13 65 28 30 43 65M19 53H37',5)+box(49,39,75,66,13,W)+
    p('M64 44H109Q120 44 120 55V88Q120 99 109 99V113L90 99H64Q54 99 54 89V55Q54 44 64 44Z')+
    l('M67 61H106M86 54V61M77 62Q82 80 102 87M97 62Q91 80 71 87',4.5)],
  ['plane','Paper plane','Papierflieger',3,
    p('M-3 49 117 8 44 68ZM117 14 50 72 92 110ZM43 77 63 94 43 109Z'),-6],
  ['support','Support','Unterstützung',0,
    p('M60 109C48 99 4 72 4 43C4 10 39 1 60 29C81 1 116 10 116 43C116 72 72 99 60 109Z')+
    star(37,44,15)+star(23,32,6),-10],
  ['presentation','Presentation','Präsentation',18,
    box(7,18,106,65,5)+box(0,5,120,9,4)+l('M60 82V92L40 112M60 92 80 112',6,R)+
    p('M44 30A21 21 0 1 0 65 51H44ZM49 26V46H69A20 20 0 0 0 49 26Z',W)+l('M76 42H99M76 56H93',5)],
  ['wave','Greeting','Gruß',5,
    p('M22 75V29A7 7 0 0 1 36 29V57H40V13A7 7 0 0 1 54 13V54H58V9A7 7 0 0 1 72 9V55H76V20A7 7 0 0 1 90 20V66L101 53Q110 46 115 56Q117 61 113 67L90 104C72 128 22 118 22 75Z')+
    l('M87 68Q66 70 64 92',5)+l('M4 35Q3 14 20 6M112 88Q111 105 96 114',5,R),-18],
  ['location','Meeting point','Treffpunkt',21,
    p('M60 103Q18 65 18 42A42 42 0 0 1 102 42Q102 65 60 103Z')+dot(60,42,21)+
    l('M31 88C-19 97 8 115 60 115S139 97 89 88',6,R)],
  ['mailbox','Mailbox','Briefkasten',13,
    p('M3 83V51A30 30 0 0 1 63 51V83ZM48 21H87Q116 21 116 51V83H68V51Q68 29 48 21ZM48 88H72V116H48Z')+
    l('M17 53H49',6)+box(78,20,14,47,5,W)+box(82,2,6,60,3)+box(82,2,32,14,2)],
  ['arrival-wire','Arrival wire','Ankunftstelegramm',9,
    tr(-2,-4,g(-9,p('M3 47L60 8L117 47V109H3Z')+p('M18 23H102V56L60 86L18 56Z',W)+
      l('M2 46L60 86L118 46M3 108L42 75M79 75L117 108',5)+l('M33 36H83M33 48H70M48 60H66',4.5,R))),0,0.898],
  ['distress-flare','Distress flare','Notfackel',11,
    tr(-8,7.5,g(35,box(45,53,30,61,5)+box(41,49,38,12,3)+p('M42 43C21 22 57 16 41-8Q65-3 62 20Q74 16 75 4Q91 32 69 43Z')+
      p('M51 43Q48 31 56 24L61 34L70 26L66 43Z',W)+l('M45 68H75M45 80H75M45 101H75',4.5)+
      l('M19 11L27 19M89 6L84 17M98 32L86 35',4.5,R)))],
  ['field-recorder','Field voice log','Sprachaufzeichnung im Gelände',3,
    tr(-0.5,1,g(-9,box(15,13,90,102,12)+box(25,2,23,19,6)+box(72,2,23,19,6)+box(26,28,68,31,3,W)+
      l('M33 44H41L46 37L53 52L61 36L67 47L74 43H86',4.5,R)+dot(39,77,9)+dot(64,77,5)+dot(83,77,5)+
      l('M29 97H92M35 105H85',3.7))),0,0.943],
  ['foil-message','Pressed foil message','In Folie geprägte Nachricht',5,
    tr(1,1,g(-9,p('M1 22Q35-2 74 16Q101 28 118 9V93Q92 115 56 101Q27 90 1 109Z')+
      l('M35 11V96M76 18V106M15 42Q22 37 26 38M15 55L26 51M15 69L26 65M87 73L103 69M87 86L98 83',4.5)+star(56,53,17)+
      dot(55,78,4)+p('M94 41L100 34L110 42L103 51Z',W))),0,0.944],
  ['handover-note','Handover note','Übergabenotiz',22,
    tr(-0.5,-3.5,g(-12,box(3,9,83,90,6)+l('M17 25H62M17 39H47M17 53H34',5)+box(31,30,86,88,9,W)+box(36,35,76,78,6)+
      l('M53 76L69 89L96 58',8)+l('M47 48H63',4))),0,0.855],
  ['interference-map','Interference map','Karte der Signalstörungen',7,
    tr(0,-0.5,g(-25,dot(61,60,40)+disc(24,60,8)+disc(96,60,8)+l('M33.24 41.1a21 21 0 0 1 0 37.8',6.5,R)+
      l('M86.76 41.1a21 21 0 0 0 0 37.8',6.5,R)+l('M39.84 27.6a36 36 0 0 1 0 64.8',6.5,R)+
      l('M80.16 27.6a36 36 0 0 0 0 64.8',6.5,R)+l('M46.44 14.1a51 51 0 0 1 0 91.8',6.5,R)+
      l('M73.56 14.1a51 51 0 0 0 0 91.8',6.5,R)+star(60,60,12)+disc(7,60,3.5)+disc(113,60,3.5))),0,1.144],
  ['language-beam','Language beam','Gebündelte Sprachübertragung',13,
    tr(-2,0,g(-6,box(0,7,64,57,9)+p('M10 58V78L30 59')+l('M14 49L29 20H33L47 49M21 39H41',5.5)+box(47,44,77,66,12,W)+
      box(52,49,67,57,9)+p('M109 100V118L88 102')+l('M67 68H105M85 59V67M74 71Q80 87 101 94M97 71Q93 85 71 94',4.5)+
      l('M75 20Q103 14 100 35M89 29L101 37L110 26',4.5,R))),0,0.886],
  ['laser-handshake','Laser handshake','Verbindungsaufbau per Laser',15,
    g(-21,g(0,p('M1 41H26L40 55V70L29 80H1Z')+box(40,54,8,17,2)+l('M10 49V71M21 56H30',4)+l('M21 78V102M10 103H32',6,R))+
      g(180,p('M1 41H26L40 55V70L29 80H1Z')+box(40,54,8,17,2)+l('M10 49V71M21 56H30',4)+l('M21 78V102M10 103H32',6,R))+
      l('M44 62H76',4,R)+star(60,62,12,R)),0,1.024],
  ['long-delay','Round-trip delay','Signallaufzeit für Hin- und Rückweg',8,
    tr(0.5,1.5,g(3,disc(29,82,27)+disc(90,35,27)+l('M29 66V83L42 91M90 19V37L80 43',5.5)+
      l('M9 49Q8 14 53 13M104 72Q103 103 65 105',6,R)+p('M42-1L63 13L42 26ZM75 92L54 105L75 118Z'))),0,0.966],
  ['navigation-ping','Navigation ping','Navigationsimpuls',2,
    l('M47 8C80 4 114 30 112 67M52 25Q92 25 95 63',8,R)+
    p('M-1 58L75 42Q80 41 78 47L54 120Q52 125 48 119L34 80L-1 63Q-6 60-1 58Z')+
    l('M35 79L60 57',4.5)+
    disc(16,96,12,A)+dot(16,96,4),-6,1.04,
    {x:165,y:99,path:'M90 81Q84 79 78 82C-5 116 49 159 99 137M235 95Q243 91 253 78'}],
  ['optical-relay','Optical relay','Optisches Relais',13,
    rep(2,i=>g(180*i,
      p('M14 24H30V96H14Q0 91 0 60Q0 29 14 24Z')+
      oval(30,60,15,37,W)+oval(30,60,11,34)+
      box(15,17,14,16,3)+box(15,88,14,15,3)+box(6,11,31,9,3)+box(6,100,31,9,3)))+
    l('M33 44L87 76M33 76L87 44',9)+
    l('M33 44L87 76M33 76L87 44',4.5,A)+
    dot(60,60,11)+star(60,60,23)+star(60,60,15,A),-17,.98,
    {path:'M88 111C39 123 26 61 70 65Q81 65 93 68M230 101Q260 111 273 132'}],
  ['parity-packet','Parity packet','Datenpaket mit Paritätsprüfung',2,
    box(2,17,113,84,13)+l('M14 58H101M82 23V95',4.5)+
    l('M19 31V45M60 31V45M39 71V85',6)+
    oval(39,38,7,9,W,4.4)+oval(19,78,7,9,W,4.4)+oval(60,78,7,9,W,4.4)+
    dot(98,38,6)+disc(98,83,29,W)+disc(98,83,24,A)+
    l('M86 83L94 91L109 75',6),-10,.965,
    {path:'M90 81Q84 79 78 82C-5 116 49 159 99 137M235 95Q243 91 253 78'}],
  ['relay-spool','Field telegraph cable','Telegrafenkabel im Gelände',23,
    p('M-8 113Q22 69 83 105Q94 111 122 109Q88 123 56 111Q25 100-8 113Z')+
    p('M61 91Q98 67 127 89L127 101Q98 104 61 91Z')+
    p('M93 37H100L103 90H91Z')+
    l('M78 48H115M83 61H110',6,R)+l('M82 48V41M110 48V41',4,R)+
    l('M55 15Q77 73 110 43M48 33Q66 97 108 59',4,A)+
    p('M27 5H38L40 95H24Z')+
    l('M3 22H61M10 40H54',8,R)+
    l('M9 22V12M55 22V12M16 40V32M48 40V32',5.5,R)+
    l('M31 54L30 78',3)+disc(84,13,10),-3,.99,
    {y:95,path:'M49 150C67 140 70 105 93 97M231 87Q257 89 272 73'}],
  ['scope-beacon','Horizon beacon','Funkfeuer am Horizont',17,
    tr(-3,6,g(-5,box(3,96,114,14,5)+p('M16 98L28 80H92L105 98Z')+box(40,44,40,44,9)+disc(60,51,20)+
      l('M26 48A34 34 0 0 1 94 48M9 48A51 51 0 0 1 111 48',6,R)+star(60,52,14)+l('M41 73H80',5))),0,0.983],
  ['sealed-log','Sealed transmission log','Versiegeltes Übertragungsprotokoll',10,
    tr(3.5,0.5,g(-10,box(9,4,90,109,7)+l('M26 8V112M41 22H81M41 36H70M41 50H59',5)+p('M62 84V121L78 111L95 121V84Z')+
      dot(79,74,31)+disc(79,74,26)+box(66,73,26,17,3,W)+ring(79,72,8,4)+disc(79,80,3))),0,0.967]
]]

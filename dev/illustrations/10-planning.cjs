'use strict'
const {R,W,p,l,dot,disc,oval,ring,box,g,tr,rep,star,gear}=require('./primitives.cjs')
module.exports=['Planning and progress','Planung und Fortschritt',[
  ['flag','Milestone','Meilenstein',2,
    l('M22 10V109M5 110H39',7,R)+p('M30 19C61-8 81 40 112 13V68C77 95 64 48 30 74Z')+star(55,40,14)],
  ['hourglass','Waiting time','Wartezeit',19,
    box(11,4,98,10,5)+box(11,106,98,10,5)+p('M20 18H100Q99 43 68 60Q99 77 100 102H20Q21 77 52 60Q21 43 20 18Z')+
    p('M31 26H89L82 39H38ZM30 95Q30 84 60 64Q90 84 90 95L60 82Z',W),12],
  ['alarm','Alarm clock','Wecker',12,
    disc(60,64,45)+p('M7 39A22 22 0 0 1 36 11ZM113 39A22 22 0 0 0 84 11Z')+l('M35 96 24 113M85 96 96 113',7,R)+
    l('M60 39V64L79 75',7)+dot(60,64,6)+rep(4,i=>g(90*i,dot(60,28,2.7),60,64)),-10],
  ['calendar','Appointment','Termin',5,
    box(9,17,102,94,10)+l('M9 43H111M33 15V26M87 15V26',5)+box(25,4,16,30,7,W)+box(79,4,16,30,7,W)+
    box(29,3,8,27,4)+box(83,3,8,27,4)+rep(7,i=>box(23+21*(i%4),56+24*Math.floor(i/4),12,12,2,W))+star(92,86,11),6],
  ['tools','Toolbox','Werkzeugkoffer',1,
    box(35,12,50,33,8)+box(43,20,34,25,2,W)+box(3,34,114,71,10)+l('M3 62H117',5)+
    rep(2,i=>tr(61*i,0,box(20,50,19,26,4,W)+box(25,54,9,17,2))),-7],
  ['battery','Energy reserve','Energievorrat',17,
    box(1,28,107,64,10)+box(112,46,8,28,3)+box(9,36,91,48,3,W)+box(14,41,26,38,2)+
    box(45,41,26,38,2)+box(76,41,9,38,2),-19],
  ['pinwheel','Brainstorming','Ideenfindung',11,
    l('M60 61V119',6,R)+rep(4,i=>g(90*i+24,p('M63 51 110 4V30Q110 51 94 51Z'),60,54))+dot(60,54,11)+disc(60,54,7)],
  ['target','Target','Ziel',2,
    disc(54,66,50)+ring(54,66,35,6)+ring(54,66,18,6)+l('M54 66 101 19',13)+l('M54 66 101 19',6,R)+
    p('M88 31 89 15 105 0V15H120L104 31Z')],
  ['medal','Award','Auszeichnung',6,
    p('M12 5H43L60 32H89L77 49H43ZM64 27 77 5H108L93 27Z')+disc(60,79,40,W)+disc(60,79,35)+gear(60,77,22,W),8],
  ['cup','Success','Erfolg',1,
    p('M27 8H93Q95 76 60 76Q25 76 27 8Z')+l('M28 20H5Q5 55 38 60M92 20H115Q115 55 82 60',7,R)+
    gear(60,37,18,W)+box(53,68,14,30,2)+box(39,92,42,12,4)+box(26,101,68,11,5),-7],
  ['chart','Growth','Entwicklung',11,
    box(9,76,27,34,4)+box(46,57,27,53,4)+box(83,39,27,71,4)+l('M11 56 48 33 67 40 106 9M87 9H106V28',7,R)],
  ['timer','Stopwatch','Stoppuhr',4,
    disc(60,69,46)+box(54,9,12,17,4)+box(41,2,38,12,4)+g(39,box(48,6,24,10,4),60,69)+p('M60 69V34A35 35 0 0 1 90 87Z',W)+
    dot(60,69,7)+l('M60 69 90 87',5)+rep(7,i=>g(i*30+150,dot(60,34,3),60,69))],
  ['branching-plan','Branching plan','Verzweigter Plan',23,
    tr(-4,5.5,g(-9,l('M25 60H50V23H81M50 60V97H81',8,R)+box(4,38,33,44)+box(74,5,45,36)+box(74,79,45,36)+
      l('M14 53H27M14 65H23M85 22L94 30 107 15M89 89L104 104M89 104L104 89',4))),0,0.976],
  ['burn-sequence','Burn sequence','Abfolge der Triebwerkszündungen',6,
    tr(-4.5,-0.5,g(11,tr(24,93,p('M-16 11V-10Q-16-29 0-40Q16-29 16-10V11L25 24H-25Z')+dot(0,-12,7)+l('M-16 9H16',4)+
      p('M-8 29H8L0 51Z'),0.65)+tr(61,62,p('M-16 11V-10Q-16-29 0-40Q16-29 16-10V11L25 24H-25Z')+dot(0,-12,7)+
      l('M-16 9H16',4)+p('M-8 29H8L0 51Z'),0.84)+tr(104,25,p('M-16 11V-10Q-16-29 0-40Q16-29 16-10V11L25 24H-25Z')+
      dot(0,-12,7)+l('M-16 9H16',4)+p('M-8 29H8L0 51Z'))+l('M80 111L88 91M42 129L48 117',4,R))),0,1.015],
  ['contingency','Contingency loop','Schleife im Notfallplan',3,
    g(-10,l('M9 65A51 51 0 0 1 91 19M111 55A51 51 0 0 1 29 101',8,R)+p('M78 26L102 36 96 7ZM42 94L18 84 24 113Z')+
      disc(60,60,32)+l('M44 59L56 71 77 46'))],
  ['crew-rotation','Crew rotation','Wechsel der Besatzung',23,
    rep(2,i=>g(180*i,
      l('M8 22Q41-14 96 11',8,R)+p('M90-5L112 18L81 22Z')))+
    rep(2,i=>tr(63*i,0,
      disc(29,55,24)+box(i?47:2,49,10,16,3)+
      box(i?8:16,45,34,21,10,W)+
      l(i?'M34 52Q29 50 26 52':'M23 56Q24 51 31 51',3.5,R)+
      p('M2 88Q4 72 29 73Q54 72 55 88Z')+
      l('M12 75Q29 85 46 75',4.5)+
      box(i?35:13,82.5,9,3.3,2,W))),-6,.995,
    {path:'M49 150C67 140 70 105 86 99M231 88Q257 89 272 73'}],
  ['duty-roster','Duty roster','Dienstplan',7,
    tr(-1,0,g(-10,box(13,11,94,105,9)+box(32,2,56,29,8,W)+box(37,0,46,26,6)+l('M50 13H70',4)+dot(36,45,8)+
      l('M53 45H88',5)+tr(0,24,dot(36,45,8)+l('M53 45H88',5))+tr(0,48,dot(36,45,8)+l('M53 45H88',5))+
      l('M32 45L35 48 41 41',2.5,R))),0,0.944],
  ['ground-track','Ground-track schedule','Zeitplan der Bodenspur',4,
    tr(-1.5,-1.5,g(-8,g(-39,l('M-7 60A67 23 0 0 1 127 60',6,R))+disc(60,60,49)+
      l('M60 12Q23 60 60 108Q97 60 60 12ZM12 60H108M20 33Q60 49 100 33M20 87Q60 71 100 87',3.3)+
      g(-39,l('M1 71Q61 97 119 71',13)+l('M-7 60A67 23 0 0 0 127 60',7,R)+dot(80,82,13)+disc(80,82,9)))),0,1.144],
  ['launch-window','Launch window','Startfenster',6,
    tr(-0.5,-6,g(-4,l('M5 67A55 55 0 0 1 115 67M6 67H21M99 67H114',7,R)+
      tr(60,72,p('M-16 11V-10Q-16-29 0-40Q16-29 16-10V11L25 24H-25Z')+dot(0,-12,7)+l('M-16 9H16',4)+
      p('M-8 29H8L0 51Z'),1.14)+l('M22 30L15 23M98 30L105 23M60 14V5',5,R))),0,0.952],
  ['mission-board','Mission board','Missionstafel',2,
    tr(1,0.5,g(-7,l('M59 4V108M31 111L46 85M89 111L74 85',7,R)+box(2,14,116,76)+l('M12 32H108M42 32V80M78 32V80',4)+
      box(13,43,19,16,3,W)+box(50,59,19,15,3,W)+l('M85 48L91 54 102 42',4))),0,1.033],
  ['night-shift','Night shift wheel','Drehscheibe für Nachtschichten',19,
    g(13,disc(60,60,54)+rep(12,i=>g(30*i,l('M60 9V16',3.8)))+
      p('M62 27C8 27 21 108 72 91Q90 84 93 66Q79 77 63 64C47 50 56 34 62 27Z',W)+star(78,44,13)),0,1.019],
  ['resupply-ledger','Resupply ledger','Nachschubverzeichnis',21,
    tr(-2,-1.5,g(-6,box(10,0,96,98)+l('M30 0V64M46 15H89M46 26H70M46 37H83',4)+
      p('M-4 63L30 45 63 62 89 49 121 65V121H-4Z',W)+tr(3,49,p('M0 16L27 2 54 16V52L27 66 0 52Z')+
      l('M1 17L27 31 53 17M27 32V64M14 10L40 24V35',3.5))+tr(65,53,p('M0 16L27 2 54 16V52L27 66 0 52Z')+
      l('M1 17L27 31 53 17M27 32V64M14 10L40 24V35',3.5),0.9))),0,0.885],
  ['retro-count','Terminal countdown','Letzte Phase des Countdowns',16,
    tr(0,-1,g(-12,box(1,21,118,77,11)+box(37,101,46,10,5)+box(47,9,26,8,2)+box(13,38,22,42,4,W)+box(18,43,12,32,2)+
      box(47,38,22,42,4,W)+box(52,43,12,32,2)+l('M82 40H103V78H82M86 59H102',5)+l('M8 60H75',3.2,R))),0,0.945],
  ['tally-counter','Sample tally counter','Handzähler für Proben',1,
    tr(-2,3.5,g(-10,box(10,22,100,87,21)+box(42,0,36,12,4)+box(50,10,20,16,3)+box(20,35,80,44,6,W)+l('M34 45V69',5,R)+
      l('M51 45V69',5,R)+l('M68 45V69',5,R)+l('M85 45V69',5,R)+l('M26 70L93 44',5,R)+l('M45 94H75',4)+box(108,43,9,22,3))),0,1.026],
  ['timeline-clips','Timeline clips','Markierungen am Zeitstrahl',14,
    tr(-2.5,1,g(-10,box(4,43,32,36,5)+box(11,51,18,6,3,W)+box(17,74,6,35,3)+tr(39,0,box(4,25,32,54,5)+box(11,33,18,6,3,W)+
      box(17,74,6,35,3))+tr(78,0,box(4,7,32,72,5)+box(11,15,18,6,3,W)+box(17,74,6,35,3))+box(0,83,118,10,4)+
      rep(3,i=>disc(20+39*i,108,5)))),0,0.992],
  ['transfer-window','Transfer window','Transferfenster',17,
    g(-24,oval(60,60,62,38)+oval(60,60,52,27,W)+p('M43 7L68 25 43 41ZM77 79L52 95 77 113Z')+dot(1,60,25)+disc(1,60,20)+
      dot(1,60,8)+dot(119,60,25)+disc(119,60,20)+dot(119,60,8)),0,0.867],
  ['waypoint-stack','Waypoint stack','Stapel von Wegpunkten',8,
    tr(-2.5,-1.5,g(-7,p('M1 55L60 30 119 55 60 80ZM1 78L20 70 60 88 100 70 119 78 60 105ZM1 100L20 92 60 112 100 92 119 100 60 128Z')+
      p('M60 71C18 40 27-4 60-4C93-4 102 40 60 71Z',W)+p('M60 64C24 35 33 0 60 0C87 0 96 35 60 64Z')+dot(60,24,11))),0,0.916]
]]

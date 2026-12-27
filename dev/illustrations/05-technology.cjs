'use strict'
const {R,W,p,l,dot,disc,oval,ring,box,g,tr,rep}=require('./primitives.cjs')
module.exports=['Software and technology','Software und Technik',[
  ['terminal','Command line','Befehlszeile',12,
    box(4,17,112,86,10)+l('M5 38H115M30 54 46 68 30 82M58 82H86',5)+dot(17,28,3)+dot(27,28,3)+dot(37,28,3),-5],
  ['source','Source code','Quellcode',22,
    disc()+l('M38 43 21 60 38 77M82 43 99 60 82 77M68 34 52 86',7)],
  ['laptop','Laptop','Notebook',0,
    box(10,17,100,72,8)+box(18,25,84,55,2,W)+p('M0 94H45L49 98H71L75 94H120Q118 107 106 107H14Q2 107 0 94Z')+disc(60,52,15)+
    g(-24,oval(60,52,29,7)+oval(60,52,24,4,W)+disc(60,52,10),60,52)],
  ['chip','Microprocessor','Mikroprozessor',18,
    box(19,19,82,82,8)+box(33,33,54,54,6,W)+box(39,39,42,42,3)+dot(49,49,4)+rep(4,i=>g(i*90,l('M33 5V20M51 5V20M69 5V20M87 5V20',7,R))),-12],
  ['branch','Version branch','Versionszweig',21,
    l('M32 20V100M32 80C32 48 88 71 88 31',12,R)+ring(32,21,15,9,R)+ring(32,99,15,9,R)+ring(88,26,15,9,R)+dot(32,21,10)+dot(32,99,10)+dot(88,26,10),-9],
  ['experiment','Test run','Testlauf',11,
    p('M44 11H76V47L108 96Q116 111 99 111H21Q4 111 12 96L44 47Z')+l('M38 11H82',8,R)+p('M52 17H68V46L80 66Q64 56 39 68L52 46Z',W)+
    dot(43,83,6)+dot(65,92,8)+dot(78,75,4)+dot(61,56,4,R)+dot(93,39,6,R)+dot(87,22,3,R),10],
  ['bug','Debugging','Fehlersuche im Code',1,
    p('M37 33A23 23 0 1 1 83 33Z')+l('M46 17 35 6M74 17 85 6M32 60 12 46V32M88 60 108 46V32M29 70H5M91 70H115M28 86 13 96V109M92 86 107 96V109',6,R)+
    box(23,38,74,73,30)+l('M60 40V111',5)+dot(42,59,5)+dot(78,59,5)+dot(36,79,4)+dot(84,79,4),-12],
  ['database','Database','Datenbank',7,
    p('M15 24H105V94C105 117 15 117 15 94Z')+oval(60,24,45,17)+rep(3,i=>l('M15 '+(24+23*i)+'c0 23 90 23 90 0',5))+dot(30,93,4)+dot(43,97,4)],
  ['network','Network','Netzwerk',4,
    rep(5,i=>g(72*i,l('M60 12V60',7,R)+disc(60,12,12)))+disc(60,60,24)+ring(60,60,14,5),18],
  ['cube','Software package','Softwarepaket',2,
    p('M60 3 109 30V90L60 117 11 90V30Z')+l('M11 30 60 58 109 30M60 58V117M34 16 84 44V65',5),-9],
  ['bot','Automation','Automatisierung',15,
    box(11,28,98,68,17)+box(0,49,8,26,4)+box(112,49,8,26,4)+l('M60 27V12',6,R)+disc(60,9,8)+
    box(24,42,72,32,14,W)+box(37,49,10,18,5)+box(73,49,10,18,5)+l('M47 84H73',5)+box(37,101,46,10,3),5],
  ['pulse','System diagnostics','Systemdiagnose',23,
    disc()+l('M13 61H33L47 33 65 88 78 52 85 61H107',6)],
  ['bitcell-loop','Bitcell readout','Auslesen einer Speicherzelle',9,
    tr(0,-0.5,g(-12,box(13,15,94,90,13)+l('M25 2V18M25 104V118',7,R)+l('M42 2V18M42 104V118',7,R)+
      l('M59 2V18M59 104V118',7,R)+l('M76 2V18M76 104V118',7,R)+l('M93 2V18M93 104V118',7,R)+
      l('M22 73H32V46H51V73H70V46H89V73H99',5)+dot(26,29,4)+l('M55 92H90',4))),0,0.896],
  ['calibration-fork','Calibration fork','Kalibriergabel',11,
    tr(-8.5,2,g(18,p('M28 11Q28 3 35 3Q42 3 42 11V54A18 18 0 0 0 78 54V11Q78 3 85 3Q92 3 92 11V54A32 32 0 0 1 28 54Z')+
      box(52,76,16,42,6)+box(45,109,30,11,5)+
      l('M16 21Q10 32 16 43M4 13Q-5 32 4 51M104 21Q110 32 104 43M116 13Q125 32 116 51',4,R))),0,1.04],
  ['cryogenic-feed','Cryogenic feed pipe','Zuleitung für tiefkalte Flüssigkeiten',15,
    tr(-0.5,-2.5,g(-8,p('M8 77H35V40Q35 16 58 16H112V49H71V85Q71 109 49 109H8Z')+box(2,69,11,47,3)+box(107,9,11,47,3)+
      l('M16 76V110M102 15V50M48 38Q48 28 59 28H81',4)+rep(3,i=>g(60*i,l('M53 51V84',4),53,67.5)))),0,0.992],
  ['fault-tree','Fault tree','Fehlerbaum',6,
    tr(-3,-0.5,g(-6,l('M27 81V55H93V82M60 26V58',7,R)+disc(27,92,25)+disc(93,92,25)+box(32,3,56,35,7)+
      p('M31 70L12 94H26L20 113 43 86H29Z',W)+l('M80 90L91 101 107 83M47 20H73',5)+dot(60,55,12)+disc(60,55,6))),0,1.042],
  ['gimbal-cable','Gimbal cable routing','Kabelführung einer kardanischen Aufhängung',18,
    g(-17,ring(60,60,35,10,R)+ring(60,60,19,6,R)+disc(60,60,8)+
      l('M60 25V41M60 79V95M42 60H20Q3 60 3 40V26M78 60H100Q117 60 117 80V94',7,R)+g(0,box(-10,1,26,29,4)+
      box(-5,-6,16,11,2)+l('M-3 15H9',4))+g(180,box(-10,1,26,29,4)+box(-5,-6,16,11,2)+l('M-3 15H9',4))),0,0.795],
  ['gripper-array','Gripper array','Greifergruppe',11,
    tr(1,3.5,g(9,box(34,1,52,16,4)+box(24,21,72,24,6)+l('M35 32H65',4)+dot(84,32,4)+
      l('M33 42L11 66 23 89H35M87 42L109 66 97 89H85',11,R)+box(36,68,48,44,4)+l('M41 73L60 84 80 73M60 84V111',4)+
      dot(14,67,4)+dot(106,67,4))),0,1.009],
  ['heat-radiator','Heat radiator','Wärmestrahler',6,
    tr(-0.5,10.5,g(-12,l('M5 38H115M5 87H115',8,R)+rep(5,i=>box(12+20*i,24,15,76,6))+l('M30 14C36 9 23 4 30-3',4,R)+
      tr(29,0,l('M30 14C36 9 23 4 30-3',4,R))+tr(58,0,l('M30 14C36 9 23 4 30-3',4,R)))),0,0.984],
  ['membrane-switch','Membrane switch','Folienschalter',1,
    tr(0,0.5,g(-6,l('M20 74V108M99 74V108',7,R)+p('M3 52L60 32 117 52V81L60 102 3 81Z')+
      l('M3 53L60 73 117 53M60 73V102',4)+p('M24 24H96V45C96 65 24 65 24 45Z',W)+p('M29 22H91V42C91 57 29 57 29 42Z')+
      oval(60,20,36,16,W)+oval(60,20,31,12))),0,0.983],
  ['monocoque-rib','Monocoque ribs','Spanten einer selbsttragenden Hülle',11,
    oval(99,60,21,32,R,8)+oval(80,60,24,37,R,8)+oval(57,60,29,43,R,8)+
    l('M44 106L99 92M66 60H120',6,R)+
    p('M37 10L101 24Q119 26 123 51L61 43Z')+
    l('M77 25Q85 31 88 39M99 30Q106 34 109 42',3.5)+
    oval(33,60,35,51,W)+oval(33,60,32,48)+oval(33,60,20,34,W)+
    rep(8,i=>dot(33+26*Math.cos(i*Math.PI/4),60+41*Math.sin(i*Math.PI/4),2.7)),-21,.995,
    {path:'M49 150C67 140 70 105 85 102M232 91Q257 89 272 73'}],
  ['optical-bench','Optical bench','Optische Bank',11,
    tr(-2,5,g(-6,box(3,91,114,17,5)+rep(4,i=>dot(16+29*i,99,3))+l('M18 62V92M59 57V92M103 35V91',8,R)+box(2,42,32,26,4)+
      g(25,box(51,29,16,47,4),59,52)+g(-31,box(95,0,16,51,4),103,24)+l('M35 55H56L102 27M102 27L124 48',4,R,'5 7'))),0,0.992],
  ['photonic-bus','Photonic bus','Optischer Datenbus',8,
    tr(0.5,0,g(-18,box(15,18,90,84,12)+l('M1 32h14M105 32h14',6,R)+l('M1 50h14M105 50h14',6,R)+
      l('M1 68h14M105 68h14',6,R)+l('M1 86h14M105 86h14',6,R)+l('M31 46H43L60 31H89',4)+dot(30,46,4)+dot(90,31,4)+
      tr(0,17,l('M31 46H43L60 31H89',4)+dot(30,46,4)+dot(90,31,4))+tr(0,34,l('M31 46H43L60 31H89',4)+dot(30,46,4)+
      dot(90,31,4)))),0,0.933],
  ['reaction-wheel','Reaction wheel','Reaktionsrad',16,
    g(-15,disc(60,60,50)+dot(60,60,39)+rep(6,i=>g(60*i,p('M56 59L62 13H72L63 60Z')))+dot(60,60,18)+disc(60,60,14)+
      dot(60,60,6)+l('M6 38A58 58 0 0 1 61 2M114 82A58 58 0 0 1 59 118',4,R)+p('M58-6L76 1 57 7ZM62 126L44 119 63 113Z')),0,0.944],
  ['telemetry-probe','Telemetry test probe','Prüfsonde für Telemetrie',13,
    tr(2,1,g(-6,l('M35 82V92C35 125 105 121 105 82',6,R)+box(1,10,66,79,10)+box(10,21,48,37,5,W)+
      l('M12 41H22L29 29 37 50 44 38H57',4,R)+dot(19,72,5)+l('M36 72H51',4)+g(-15,box(92,36,22,47,6)+box(88,31,30,8,2)+
      p('M97 29L103 0 109 29Z')+l('M98 51h10M98 60h10',4),103,62))),0,1.016],
  ['vacuum-valve','Vacuum valve','Vakuumventil',6,
    tr(-1.5,-2,g(-5,p('M8 43L60 69 112 43V111L60 85 8 111Z')+box(0,39,12,76,3)+box(108,39,12,76,3)+l('M60 14V53',11,R)+
      box(25,6,70,15,7)+box(43,27,34,11,4)+dot(60,77,27)+disc(60,77,22)+dot(60,77,7)+l('M19 54V99M101 54V99',4))),0,0.944],
  ['wave-solder','Wave solder','Wellenlöten',4,
    tr(0.5,0.5,g(-7,p('M4 65Q26 47 51 67Q77 90 116 55V108H4Z')+l('M16 78Q33 69 52 83Q77 103 104 81',4)+box(3,11,114,23,5)+
      box(18,30,8,36,3)+box(57,30,8,46,3)+box(96,30,8,36,3)+l('M16 22H44M63 22H99',4))),0,0.959]
]]


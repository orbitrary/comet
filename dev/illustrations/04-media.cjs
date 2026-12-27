'use strict'
const {R,W,A,p,l,dot,disc,oval,ring,box,g,tr,rep,star}=require('./primitives.cjs')
module.exports=['Image and sound','Bild und Ton',[
  ['camera','Camera','Kamera',10,
    box(4,28,112,77,11)+p('M28 34 39 15H81L92 34Z')+box(11,20,13,7,2)+ring(60,66,27,6)+dot(60,66,13)+l('M88 40H102',5)+dot(51,57,4,R),-8],
  ['video','Video camera','Videokamera',18,
    box(5,31,76,61,12)+p('M86 46 115 30V93L86 77Z')+box(12,21,30,6,3)+p('M34 46 58 61 34 77Z',W)],
  ['headphones','Headphones','Kopfhörer',9,
    l('M11 70V58A49 49 0 0 1 109 58V70',10,R)+box(5,60,31,47,10)+box(84,60,31,47,10)+l('M21 62V105M99 62V105',4)+l('M46 76V90M60 63V103M74 76V90',6,R),-11],
  ['microphone','Microphone','Mikrofon',4,
    box(34,3,52,75,25)+l('M23 51A37 37 0 0 0 97 51M60 88V114M41 114H79',7,R)+l('M36 28H50M36 41H50M36 54H50M84 28H70M84 41H70M84 54H70',4),12],
  ['record','Vinyl record','Schallplatte',7,
    disc()+dot(60,60,19)+dot(60,60,5,R)+l('M19 60Q21 23 60 19M29 60Q31 32 60 29M60 101Q97 97 101 60M60 91Q90 90 91 60',3)],
  ['melody','Melody','Melodie',0,
    p('M30 90V16L105 7V78H96V33L39 40V90Z')+oval(21,92,18,14)+oval(87,80,18,14)+star(64,58,12,R)+star(53,91,7,R),-10],
  ['radio','Transistor radio','Transistorradio',16,
    box(6,35,108,71,10)+l('M20 33 93 6',5,R)+dot(95,5,4,R)+box(15,46,90,8,2,W)+box(70,44,5,13,2)+
    ring(89,80,12,5)+dot(89,80,3)+rep(3,i=>l('M21 '+(68+i*10)+'H61',5)),-5],
  ['slate','Clapperboard','Filmklappe',11,
    box(9,44,102,64,7)+box(9,44,102,11,0)+g(-15,box(9,23,102,16,2)+l('M18 22 33 40M44 22 59 40 M70 22 85 40M96 22 111 40',5),9,39)+
    l('M10 60H111M19 60 32 43M45 60 58 43M71 60 84 43M97 60 110 43',5)+p('M51 71 74 85 51 98Z',W),-4],
  ['gamepad','Game controller','Spielcontroller',13,
    p('M23 23Q44 19 54 28H66Q78 19 97 23C116 29 128 103 104 101Q93 100 79 82H41Q27 100 16 101C-8 103 4 29 23 23Z')+
    l('M20 53H46M33 40V66',7)+dot(80,60,5)+dot(95,46,5)+dot(53,69,3.5)+dot(65,69,3.5),-10],
  ['reel','Film reel','Filmrolle',6,
    disc(56,58,50)+rep(5,i=>g(72*i,dot(56,28,12),56,58))+dot(56,58,5)+l('M56 105H118',6,R)],
  ['print','Photo print','Fotodruck',2,
    box(13,5,94,110,5)+box(22,16,76,72,3,W)+p('M26 84 48 44 66 64 79 50 94 84Z')+dot(75,34,10,R)+star(42,32,6,R)+dot(60,101,4),11],
  ['speaker','Speaker','Lautsprecher',17,
    box(23,3,74,114,10)+dot(60,29,13)+dot(60,29,6,R)+ring(60,79,24,5)+dot(60,79,9)+l('M12 38Q0 60 12 82M108 38Q120 60 108 82',5,R),7],
  ['anaglyph','Stereo lunar pair','Stereobildpaar vom Mond',4,
    tr(-1,2,g(-9,box(9,24,110,77,8,A)+box(3,15,109,77)+box(12,24,91,58,3,W)+p('M22 76L47 45L61 59L78 37L100 76Z',A)+
      p('M14 76L39 45L53 59L70 37L92 76Z')+dot(34,37,8,A)+disc(28,37,8))),0,0.937],
  ['darkroom','Orbital darkroom','Dunkelkammer in der Umlaufbahn',11,
    tr(-2.5,0.5,g(-4,box(10,6,9,94,4)+box(47,4,43,21,5)+box(39,20,60,21,5)+box(54,44,30,12,4)+
      l('M15 22H43M11 92H117M48 83L59 64M80 64L92 83',5,R)+p('M1 91H120L112 113H10Z')+l('M48 29H68M32 100H94',4)+
      box(54,81,32,5,2))),0,1.008],
  ['downlink-receiver','Downlink receiver','Empfänger der Bodenstation',8,
    tr(6,5.5,g(-11,p('M6 14L94 91Q13 118 6 14')+l('M32 72L8 107H88L66 91M37 68L81 24',8,R)+disc(82,24,9)+
      l('M18 45Q23 70 42 79M46 54L56 64',4.5)+l('M84 7Q101 9 101 26M86-5Q115 0 114 28',5,R))),0,0.916],
  ['exposure-bracket','Exposure bracket','Belichtungsreihe',1,
    tr(-1,-3,g(-12,box(3,25,114,80,10)+box(42,14,39,16,5)+box(12,17,18,8,2)+l('M14 49H35M24 39V59M14 81H35',5)+
      dot(76,65,32)+disc(76,65,25)+p('M76 45A20 20 0 0 1 76 85Z',W)+dot(103,37,4))),0,0.952],
  ['frame-stitch','Orbital frame stitch','Zusammenfügen von Orbitalaufnahmen',20,
    tr(-1.5,-3.5,g(-8,box(3,10,78,78,5)+box(12,19,60,54,1,W)+p('M13 68L30 49L40 58L54 40L70 67Z')+disc(30,34,8)+
      box(34,33,86,84,8,W)+box(39,38,77,74,5)+box(48,47,59,48,1,W)+p('M47 93L65 67L77 80L92 59L109 93Z')+disc(64,60,6)+
      l('M36 47h12M36 62h12M36 77h12',4))),0,0.922],
  ['kinetoscope','Kinetoscope drum','Kinetoskoptrommel',20,
    oval(60,109,35,7)+box(53,78,14,31,2)+
    p('M5 25H115V80C105 102 15 102 5 80Z')+
    oval(60,25,55,18)+oval(60,24,44,10,W)+l('M5 26C10 50 110 50 115 26',4.5)+
    rep(7,i=>tr(15+15*i,47-(i-3)**2*0.72,box(-2.6,3,5.2,13,2.6,W)))+
    rep(5,i=>tr(19+20.5*i,70-(i-2)**2*1.95,box(-8,0,16,20,2.5,W)+disc(0,i===2?6:i%2?11:14,3.5))),-9,.986,
    {path:'M53 109C38 89 61 69 99 66M233 104C252 120 259 140 245 151'}],
  ['loop-tape','Telemetry tape loop','Bandschleife für Telemetriedaten',5,
    tr(-0.5,-1,g(-32,box(0,30,120,62,31)+dot(31,61,19)+dot(89,61,19)+disc(31,61,11)+disc(89,61,11)+dot(31,61,4)+
      dot(89,61,4)+box(31,34,7,5,1,W)+box(31,83,7,5,1,W)+box(44,34,7,5,1,W)+box(44,83,7,5,1,W)+box(57,34,7,5,1,W)+
      box(57,83,7,5,1,W)+box(70,34,7,5,1,W)+box(70,83,7,5,1,W)+box(83,34,7,5,1,W)+box(83,83,7,5,1,W)+
      l('M5 62Q5 49 17 42M102 80Q114 72 114 60',4))),0,1.09],
  ['projection-dome','Sky projection','Himmelsprojektion',14,
    tr(-1.5,-4,g(-4,p('M3 73A57 57 0 0 1 117 73Q62 99 3 73')+p('M31 81L58 42L88 81Z',W)+disc(59,77,11)+dot(59,77,4)+
      star(48,35,10)+star(84,46,9)+dot(33,50,4)+l('M34 50L48 35L84 46',3.5)+
      l('M6 85Q60 111 114 85M30 105Q58 112 90 105',6,R))),0,1.078],
  ['signal-probe','Signal probe pickup','Signalaufnahme mit einer Messsonde',0,
    tr(8,2.5,g(-9,box(3,11,71,91,9)+box(11,21,55,43,4,W)+l('M12 43H21L28 30L36 54L44 36L49 43H65',4.5,R)+dot(22,82,8)+
      l('M41 78H61M41 87H50',4)+l('M52 100C52 127 111 123 96 87L95 70',5,R)+box(86,28,18,47,7)+box(80,27,30,7,3)+
      l('M95 27V4',5,R)+l('M94 41V53',4))),0,0.959],
  ['slit-spectrum','Slit spectrum','Spaltspektrum',12,
    tr(0,4.5,g(-6,p('M3 34L31 23V96L3 85Z')+p('M47 36L67 60L47 84L35 60Z')+
      p('M57 40L108 2L116 23L65 49ZM71 55L116 46V73L71 65ZM64 70L116 97L107 118L55 78Z')+
      l('M19 42V77M95 49V71M105 48V72M84 86L80 96M85 22L89 31',4))),0,1.008],
  ['solar-photogram','Solar photogram','Fotogramm im Sonnenlicht',19,
    tr(0,-0.5,g(-12,box(13,5,94,111,5)+p('M34 93Q19 50 79 31Q91 75 34 93',W)+
      l('M30 96L67 51M48 76L45 56M57 64L72 66',4.7,R)+star(38,33,12)+dot(85,92,6)+dot(76,99,3)+l('M67 16H96V45',4))),0,0.906],
  ['spectrogram','Pulsar spectrogram','Spektrogramm eines Pulsars',6,
    tr(0,0.5,g(-9,box(1,16,118,87,9)+l('M12 53.5v9',4.7)+l('M20.7 48v20',4.7)+l('M29.4 39v38',4.7)+l('M38.1 47.5v21',4.7)+
      l('M46.8 52.5v11',4.7)+l('M55.5 39v38',4.7)+l('M64.2 29.5v57',4.7)+l('M72.9 50.5v15',4.7)+l('M81.6 44v28',4.7)+
      l('M90.3 33v50',4.7)+l('M99 45v26',4.7)+l('M107.7 53v10',4.7)+l('M14 93H46M54 93H67M100 25H109',3.5))),0,0.945],
  ['synchronizer','Timecode synchronizer','Zeitcode-Synchronisator',2,
    tr(2.5,14.5,g(-4,box(6,34,108,71,7)+g(-16,box(5,14,108,18,3)+l('M20 14L30 32M49 14L59 32M78 14L88 32'),5,32)+
      dot(17,44,4)+l('M20 67H35V54H49V67H101M20 88H61V75H75V88H101',4)+dot(99,45,4))),0,0.952],
  ['viewfinder','Lunar viewfinder','Sucher für Mondaufnahmen',10,
    tr(0,-1,g(-5,box(11,26,98,68,16,W)+l('M3 39V16H30M90 16H117V39M117 84V106H90M30 106H3V84',8,R)+disc(60,61,36)+
      p('M69 32C34 53 60 81 86 69Q67 96 43 79Q20 51 51 36Z',W)+star(77,51,10)+l('M24 62H34M86 62H96',4)+
      l('M60 26V38M60 84V96',4))),0,0.908],
  ['waveguide','Acoustic waveguide','Akustischer Wellenleiter',17,
    tr(1,4,g(-9,box(1,37,23,48,6)+p('M28 37Q65 37 88 10V111Q59 85 28 85Z')+l('M13 50V72M26 61H46L75 43M26 71H45L73 85',5)+
      l('M99 48Q107 60 99 73M109 36Q124 61 109 84',5.5,R))),0,1.008]
]]


const {ink,fur,stripe,red,blue,white,paper,silver,sky,sand,group,place,pivot,shape,solid,line,dot,oval,rect,star,dashed,tag,pieces,grip,paw,standing,arm,shine,alert,music,letters,heart,globe,mug,flag,box,camera,hero,carry,run,leap,rope,seated,paws,hunched,doze,tray,throwArcs}=require('../states/studio.cjs')
const scenes={}
scenes.telescope=['Wrong end','Verkehrt herum',
 'Comet peers into the wide end of a brass telescope. The dot is right behind him.',
 'Comet blickt durch das dicke Ende des Fernrohrs. Der Punkt sitzt direkt hinter ihm.',c=>{
 const scope=rect(95,-46,197,92,7,sand,12)+rect(252,-61,47,122,11,red)+rect(37,-67,164,134,9,sand)+
 rect(-35,-97,95,194,12,blue)+oval(-49,0,45,95,sky,11)+line('M-65-43Q-73-20-72 11',white,14)+line('M91-36H178',white,12)
 const tripod=line('M824 426L705 709M824 426L966 695M824 426L859 669',ink,22)+dot(824,426,35,red,10)
 return seated(c,277,28,1,7,9,3)+tripod+
 c.tilt(place(754,344,scope,-25)+grip(776,453,-9,1.08,true),'scan',826,432,5.5,8)+
 paw(489,564,-5,1.14)+c.drift(dot(256,437,43),'dot',0,-16,5.8)+shine(c,967,143,.78)
}]
scenes.landing=['First landing','Erste Landung',
 'Comet plants a star flag on the smallest moon he could find.',
 'Comet hisst eine Sternenflagge auf dem kleinsten Mond, den er finden konnte.',c=>{
 const moon=dot(597,750,142,sky,13)+oval(540,792,44,28,silver)+oval(648,837,30,17,silver)+oval(689,762,20,28,silver)
 return moon+place(781,382,flag(c),7)+hero(c,271,20,5,.95,9,-7)+
   arm(461,484,438,543)+arm(627,470,765,422,true,-18)+
   c.drift(dot(351,699,38),'dot',-8,-21,6.1)+shine(c,375,164,.74,true)
}]
scenes.radio=['Open channel','Offener Kanal',
 'Comet tries to reach a tiny satellite with a walkie-talkie.',
 'Comet funkt mit einem winzigen Satelliten.',c=>{
 const radio=line('M-40-91V-180',ink,16)+dot(-40,-185,17,red,8)+rect(-60,-100,120,200,17,blue)+
 rect(-34,-70,68,55,7,sky,8)+line('M-32 19H31M-32 44H31M-32 69H31',white,9)
 const sat=rect(-121,-27,242,54,6,blue,9)+line('M-99-23V23M-72-23V23M72-23V23M99-23V23',sky,6)+
 rect(-40,-42,80,84,9,paper,10)+solid('M-71 40H71Q0 117-71 40Z',paper,9)+line('M0 65V100',ink,8)+dot(0,104,11,red,6)
 const signal=line('M832 280Q884 286 898 330M845 236Q923 254 943 314',blue,10)
 return seated(c,279,67,.94,9,9,-8)+paw(475,544,-4,1.14)+c.tilt(place(736,448,radio,9)+grip(696,470,-8,1.1,true),'call',678,518,5.6,6.9)+
 c.drift(place(964,113,sat,27),'satellite',13,-12,6.4)+c.glint(signal,'signal',5.7)
}]
scenes.meteor=['Meteor rider','Sternschnuppenritt',
 'Comet rides a shooting star. He looks very sure of the steering.',
 'Comet reitet auf einer Sternschnuppe. Er ist sich ziemlich sicher, dass er lenken kann.',c=>{
 const trail=solid('M-77-15L-472 72L-352 82L-508 193L-324 155L-363 199L-33 86Z',red,12)+
 shape('M-96 37L-257 77L-203 87L-340 149L-92 86Z',paper)
 const rock=place(434,552,trail+dot(0,0,146,sky,12)+oval(77,-45,27,42,silver)+oval(39,70,43,29,silver)+dot(-92,34,27,silver),-6)
 const p=pieces('Orbit')
 const rider=c.tail('Orbit')+c.scarf('Orbit')+p('hinterpfote-rechts','koerper','schal')+
 c.namedFace('Orbit')+c.tilt(p('pfote-rechts'),'wave',496,269,-9,6.5)+rock+p('hinterpfote-links','pfote-links')
 return c.drift(place(297,45,rider,-7),'flight',18,-12,6.1)+shine(c,1051,206,.93)+
  c.drift(line('M237 460L310 426M203 530L355 459',blue,12),'speed',-26,15)
}]
scenes.saucer=['First contact','Erster Kontakt',
 'Comet pilots a flying saucer while a blue dot floats above the glass.',
 'Comet steuert eine fliegende Untertasse. Ein blauer Punkt schwebt über der Glaskuppel.',c=>{
 const ufo=solid('M-317-3Q0 237 317-3Z',stripe,12)+oval(0,0,378,98,red,12)+
 solid('M-255-13C-250-420 250-420 255-13Q0 60-255-13Z',sky,12)+
 line('M-195-153Q-176-200-138-224',white,15)+c.head(0,-100,12,.659,7,10)+
 solid('M-335 1Q0 119 335 1Q306 103 0 106Q-311 103-335 1Z',blue)+
 [-217,-117,0,117,217].map((x,i)=>c.glint(dot(x,Math.round(79-x*x*.00053),16,paper),'porthole',6.3,i*.28)).join('')+
 paws(-110,45,224,.8)
 return c.drift(place(624,512,ufo,-8,1.09),'hover',0,-18,6.9)+
 c.drift(dot(796,126,37),'dot',14,-28,6.1)+shine(c,319,279,.9,true)+shine(c,1016,605,.76)
}]
scenes.fishing=['Catch of the day','Der Fang des Tages',
 'Comet lets the blue dot dangle from a fishing rod.',
 'Comet lässt den blauen Punkt an der Angel baumeln.',c=>{
 const rod=line('M648 566Q850 139 1034 233',ink,15)+line('M633 607L710 465',red,24)+
 dot(733,486,34,silver,9)+dot(733,486,13,blue)+
 c.tilt(line('M1034 233V559',blue,5)+dot(1034,563,44,blue,9),'catch',1034,233,6.5,6.4)
 return seated(c,249,27,1,16,11,5)+c.tilt(rod+grip(700,504,-9,1.15,true),'reel',683,524,-3.3,8.4)+paw(454,570,-1,1.12)+
 c.drift(line('M910 656Q949 683 988 656Q1027 683 1066 656Q1105 683 1144 656',blue,12),'ripples',-29,3)+shine(c,883,140,.75)
}]
scenes.flutter=['Butterfly','Schmetterling',
 'Comet freezes as a butterfly lands on the tip of his outstretched paw.',
 'Comet erstarrt, als sich ein Schmetterling auf seine ausgestreckte Pfote setzt.',c=>{
 const wing=solid('M1 0C48-143 134-60 61-4C126 37 38 107 1 11Z',blue,9)+dot(56,-39,15,paper)+dot(44,23,11,sky)
 const insect=c.tilt(wing,'wing-right',0,0,9,3.8)+c.tilt(group('scale(-1 1)',wing),'wing-left',0,0,-9,3.8)+
 line('M0-12V38M0-12Q0-54-29-58M0-12Q0-54 29-58',ink,9)+dot(0,-12,15,red,8)
 return seated(c,277,15,1,-7,11,-7)+paw(475,565,4,1.14)+
 c.tilt(arm(681,524,879,406,true,6,1.24,true)+place(891,339,insect,12,.75),'careful',690,519,-3,8.1)+
 c.drift(dashed('M930 236Q1049 183 997 131C966 100 938 145 993 159Q1066 178 1078 66',blue,9),'trail',-8,-12)
}]
scenes.seedling=['Small beginnings','Kleiner Anfang',
 'Comet waters a tiny sprout. The watering can is almost as big as he is.',
 'Comet gießt einen winzigen Keimling mit einer viel zu großen Kanne.',c=>{
 const can=oval(-130,0,82,66,'none',23,ink)+oval(-130,0,82,66,'none',11,red)+
 solid('M82 34L241-43L255-9L93 94Z',red)+solid('M201-53L259-85L306 5L249 31Z',red)+
 rect(-127,-95,244,209,40,red,12)+oval(-6,-88,99,26,ink)+star(6,19,55,paper)
 const leaf=line('M0 0V-107',ink,9)+solid('M0-58Q-107-28-109-122Q-21-148 0-58Z',blue,9)+
 solid('M0-79Q10-178 92-162Q98-78 0-79Z',sky,9)
 const pot=solid('M-76-11H76L52 107H-52Z',sand)+rect(-90,-30,180,44,11,paper,9)
 return hero(c,177,52,15,.93,9,13)+
 c.tilt(place(587,468,can,17,.91)+grip(389,435,18)+grip(643,497,-12,1,true),'pour',593,507,6,6.6)+
 c.tilt(place(999,619,leaf),'grow',999,620,6)+place(999,619,pot)+
 [0,1,2].map(i=>c.drift(dot(875+i*24,518+i*28,10),'water',13,17,2.4,.28*i)).join('')+shine(c,976,331,.8)
}]
scenes.kite=['Kite patrol','Drachenflug',
 'Comet sprints after a starry kite that has other plans.',
 'Comet rennt einem Flugdrachen hinterher, der eigene Pläne hat.',c=>{
 const kite=solid('M0-147L147-29L0 197L-147-29Z',red)+shape('M0-140V-29H138ZM-137-27H0V185Z',paper)+
 line('M0-143V190M-138-29H142',ink,8)+dot(0,-29,26,blue,8)
 const spool=rect(473,440,103,84,6,sand)+line('M485 433V536M565 433V536',red,18)
 return c.tilt(line('M600 508Q878 607 943 151',ink,6)+place(944,158,kite,22,.95),'tug',596,508,3.2,8.4)+
 run(c,157,48,.94,0,{prop:spool,hands:grip(452,493,9,1.08)+grip(579,469,0,1.1,true)})+
 c.drift(line('M864 382L896 428M898 360L924 407',blue,11),'wind',6,-11)+throwArcs(c,240,278)
}]
scenes.compass=['North by whisker','Immer der Nase nach',
 'Comet holds his compass upside down. The needle is unimpressed.',
 'Comet hält seinen Kompass verkehrt herum. Die Nadel bleibt unbeeindruckt.',c=>{
 const face=dot(0,0,161,blue,12)+dot(0,0,135,paper,10)+
 [0,90,180,270].map(x=>pivot(0,0,x,line('M0-112V-94',ink,10))).join('')+
 c.tilt(place(0,0,solid('M0-105L34 0L0 105L-34 0Z',red,8)+shape('M-28 0L0 92L28 0Z',sky)+dot(0,0,15,ink),29),'needle',0,0,-33,7.6)+
 oval(0,183,27,23,'none',13,ink)
 return carry(c,face,{angle:8,hs:148,y:503,look:25})+alert(c,883,252,31)
}]
module.exports={scenes,category:'In the field',category_de:'Unterwegs'}

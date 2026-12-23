const {ink,fur,stripe,red,blue,white,paper,silver,sky,sand,group,place,pivot,shape,solid,line,dot,oval,rect,star,dashed,tag,pieces,grip,paw,standing,arm,shine,alert,music,letters,heart,globe,mug,flag,box,camera,hero,carry,run,leap,rope,seated,paws,hunched,doze,tray,throwArcs}=require('../states/studio.cjs')
const scenes={}
// The quiet running joke. These are opt-in poses for corners, reveals and small rewards.
scenes.tip=['Silent steps','Schleichgang',
 'Comet tiptoes past a trail of very obvious blue paw prints.',
 'Comet schleicht auf Zehenspitzen an einer unübersehbaren Spur blauer Pfotenabdrücke vorbei.',c=>{
 const print=oval(0,7,30,22,blue)+dot(-30,-20,11)+dot(-4,-31,13)+dot(23,-22,11)
 const footprints=[[218,703,-18],[314,761,7],[367,665,18]].map(([x,y,a],i)=>c.glint(place(x,y,print,a),'track',7.9,.42*i)).join('')
 const body=run(c,286,23,.95,0,{head:c.head(451,248,14,.98,9,-3),
  hands:c.tilt(arm(378,486,562,391,true,-9,1.08),'shh',393,481,-4.2,6.6)+
  c.tilt(arm(510,436,735,460,true,9,1.16,true),'feel',511,452,-7.2,7.3)})
 return footprints+body+c.drift(dot(1007,216,39),'dot',-8,-22,6.1)+alert(c,1063,148,19)
}]
scenes.plant=['Perfect camouflage','Perfekte Tarnung',
 'Comet hides behind a houseplant. The striped tail remains in plain sight.',
 'Comet versteckt sich hinter einer Zimmerpflanze. Sein Ringelschwanz ist bestens zu sehen.',c=>{
 const green=solid('M0 0C-134-64-83-241 0-317C83-240 134-64 0 0Z',sky)+line('M0-15V-236M0-82L36-136M0-136L-35-186',blue,10)
 const leaves=[[-69,.86],[-44,1.11],[-9,1.4],[39,1.17],[72,.86]].map(([a,k],i)=>c.tilt(place(563,490,green,a,k),'leaf',563,490,i%2?3:-3.2,7.2,.23*i)).join('')
 const pot=solid('M350 485H789L731 719H408Z',sand,13)+rect(326,462,486,68,15,red,13)+star(569,611,62,paper)
 return place(422,35,standing(c),0,.95)+c.tilt(c.head(781,338,39,.92,9,0),'peek',682,460,-6,8.7)+
 leaves+pot+grip(784,504,11,1.09,true)+c.drift(dot(1033,223,31),'dot',4,-17,6.3)
}]
scenes.fan=['Under cover','In Deckung',
 'Comet hides behind a folding fan. His ears give him away.',
 'Comet duckt sich hinter einen Fächer. Die Ohren verraten ihn.',c=>{
 const wedge=solid('M0 0L-54-316Q0-356 54-316Z',paper,9)
 const fan=[-65,-46,-28,-10,8,26,44,62].map((a,i)=>pivot(0,0,a,i%2?wedge:wedge.replaceAll(paper,red))).join('')+
 dot(0,-1,35,blue,9)+c.tilt(line('M12 16Q98 46 69 124',blue,10)+dot(69,124,27,blue,9),'charm',14,14,9,7.2)
 return hero(c,291,-5,-5,1.01,5,-12)+
 c.tilt(place(652,573,fan,5,1.08)+grip(516,527,2,1.09)+grip(771,520,-6,1.09,true),'hide',649,586,7.6,8.8)+shine(c,936,169,.92)
}]
scenes.smoke=['Smoke trick','Rauchzeichen',
 'Comet disappears in a puff of smoke. Two paws and a tail remain.',
 'Comet verschwindet in einer Rauchwolke. Zwei Pfoten und der Schwanz bleiben übrig.',c=>{
 const smoke=solid('M-268 109C-429 69-387-138-253-124C-251-249-101-284-47-171C39-343 228-270 198-142C359-195 432 21 291 91C319 204 168 251 85 168C-8 262-168 235-177 162Q-268 188-268 109Z',sky,12)+
 line('M-290 6Q-288-57-228-56M-148-161Q-97-187-83-130M213 25Q276 10 238-55',white,16)
 const k=pieces('Kiste')
 const feet=place(-1111,0,c.tail('Kiste',-8)+c.scarf('Kiste',-4)+c.tilt(k('hinterpfote-links'),'kick',1682,336,7,4.4)+
 c.tilt(k('hinterpfote-rechts'),'flail',1835,337,-9,4.4,.4)+k('koerper'))
 return feet+c.drift(place(652,554,smoke,6,.91),'vanish',-9,-14,6.6)+
 c.drift(dot(330,260,50,sky,10)+dot(262,177,24,sky,9),'puff',-19,-29,6.6)+
 c.drift(dot(1060,640,35),'target',13,2)+shine(c,1003,237,.85)
}]
scenes.star=['Paper shuriken','Papierstern',
 'Comet launches a folded paper star. It circles back towards his ear.',
 'Comet wirft einen gefalteten Papierstern. Der nimmt Kurs auf sein Ohr.',c=>{
 const starlet=solid('M0-124L48-55L122 0L55 48L0 124L-48 55L-124 0L-55-48Z',white,11)+
 shape('M0-111V-7L42-50ZM111 0H7L50 42ZM0 111V7L-42 50ZM-111 0H-7L-50-42Z',blue)+dot(0,0,17,ink)
 const flight=c.tilt(place(300,140,starlet,14,.83),'spin',300,140,79,6.1)
 return leap(c,236,96,.94,0)+c.drift(flight,'return',19,14,6.8)+
 c.glint(dashed('M972 348C1163 10 605-28 415 111',blue,9,'10 26'),'loop',6.9)+alert(c,1037,245,18)
}]
scenes.balance=['Steady paws','Das Gleichgewicht',
 'Comet balances on the blue dot, paws stretched out, utterly convinced he has it under control.',
 'Comet balanciert mit ausgestreckten Pfoten auf dem blauen Punkt. Er hat alles im Griff. Ganz sicher.',c=>{
 const orb=dot(629,770,109,blue,12)+line('M563 751Q572 711 605 703',sky,13)
 const p=pieces('Winken')
 const body=place(285,8,group('translate(-718 -6)',c.tail('Winken'))+c.scarf('Winken')+p('koerper','schal')+
 c.tilt(p('hinterpfote-links'),'hock',286,614,5.5,6.7)+pivot(407,599,-18,p('hinterpfote-rechts'))+
 c.tilt(c.head(321,278,4,1,1,1,true),'serene',318,413,-3.3,6.1))
 return orb+c.tilt(body+arm(522,510,295,461,false,-12,1.13,true)+arm(708,509,962,440,true,11,1.13,true),'steady',626,692,5.9,8.9)+
 c.drift(line('M216 449Q204 420 224 394M1014 500Q1041 489 1045 460',blue,12),'wobble',5,-7)
}]
scenes.decoy=['Decoy','Ablenkungsmanöver',
 'Comet hides behind a wooden sign with an extremely convincing drawing of a cat.',
 'Comet versteckt sich hinter einem Holzschild mit einem äußerst überzeugenden Katzenbild.',c=>{
 const cat=solid('M-94 4L-88-118L-34-72H34L88-118L94 4Q94 59 0 59T-94 4Z',paper,11)+
 dot(-37,-6,13,ink)+dot(37,-6,13,ink)+line('M-15 18Q0 30 15 18M-63 1L-122-14M-63 21L-121 37M63 1L122-14M63 21L121 37',ink,8)+
 line('M-60 61H60L102 98L45 81',red,22)
 const sign=rect(430,317,77,391,11,sand)+rect(250,148,439,416,17,sand,12)+
 rect(274,173,391,364,11,paper,0)+[287,650].flatMap(x=>[185,519].map(y=>dot(x,y,9,ink))).join('')+place(470,360,cat,-8,1.22)
 return place(459,97,standing(c),0,.87)+c.tilt(c.head(749,329,46,.88,13,-4),'peek',674,448,-5.7,7.8)+
 sign+grip(691,302,59,1.18,true)+grip(682,499,47,1.11,true)+c.drift(dot(991,183,34),'dot',-7,-11,6.6)
}]
scenes.trap=['Caught in the act','Auf frischer Tat',
 'Comet hangs upside down over a bell. One paw is a whisker away from making a noise.',
 'Comet baumelt kopfüber über einer Glocke. Eine Pfote ist nur noch eine Schnurrhaarbreite vom Klingeln entfernt.',c=>{
 const bell=dot(0,78,35,red,9)+solid('M-135 76Q-96 37-99-9Q-100-89-21-93V-113Q0-144 21-113V-93Q99-89 99-9Q96 37 135 76Z',sand)+
 line('M-57-37Q-50-59-28-63',white,13)+line('M-117 51H117',ink,9)
 const loop=oval(563,2,71,41,'none',17,ink)
 // Both rope ends sit inside the square canvas.
 return loop+rope(c,217,0,.96,'',-9)+
 c.tilt(place(918,615,bell,-13,1.07),'chime',887,496,10.8,7.3)+
 c.glint(line('M1036 498Q1082 524 1078 567M1066 468Q1125 503 1124 576',blue,12),'loud',7.3,.75)+
 c.drift(dot(769,743,35),'dot',-20,0)
}]
module.exports={scenes,category:'Ninja tricks',category_de:'Ninja-Tricks'}

const {ink,fur,stripe,red,blue,white,paper,silver,sky,sand,group,place,pivot,shape,solid,line,dot,oval,rect,star,dashed,tag,pieces,grip,paw,standing,arm,shine,alert,music,letters,heart,globe,mug,flag,box,camera,hero,carry,run,leap,rope,seated,paws,hunched,doze,tray,throwArcs}=require('../states/studio.cjs')
const scenes={}
scenes.pizza=['One last slice','Das letzte Stück',
 'Comet proudly presents a slice of pizza. The last topping is already falling off.',
 'Comet präsentiert stolz ein Stück Pizza. Der letzte Belag macht sich selbstständig.',c=>{
 const slice=solid('M-144-137Q0-197 144-137L0 167Z',sand)+solid('M-135-115Q0-170 135-115L0 147Z',paper,7)+
 [[-49,-60],[51,-83],[0,9]].map(([x,y])=>dot(x,y,29,red,6)).join('')+
 line('M-148-133Q0-191 148-133',ink,55)+line('M-148-133Q0-191 148-133',sand,35)
 const hat=solid('M-137 19Q-245-13-178-77Q-151-102-95-82Q0-211 100-85Q207-112 204-32Q199 1 152 19V94H-137Z',white,11)+
 line('M-132 31H148M-60-19L-57 26M52-26L49 26',silver,10)
 return hero(c,263,112,4,.93,6,6)+c.tilt(place(563,160,hat,-7,.89),'toque',584,178,4.1)+
 c.tilt(place(822,467,slice,18,.96)+grip(727,482,14,1.08,true),'slice',696,481,-6.8)+
 arm(474,542,436,609)+c.drift(dot(933,627,29,red,6),'topping',-9,38,5.3)+shine(c,942,222)
}]
scenes.espresso=['Double shot','Doppelter Espresso',
 'Comet peers over a very large cup. A heart rises with the steam.',
 'Comet lugt über den Rand eines viel zu großen Bechers. Mit dem Dampf steigt ein Herz auf.',c=>{
 const cup=oval(212,-6,94,77,'none',51,ink)+oval(212,-6,94,77,'none',27,paper)+
 solid('M-235-107H206V27Q202 137 84 137H-103Q-221 137-231 25Z',blue)+
 oval(-17,-104,215,32,sand,11)+star(-18,10,87,paper)+oval(-13,151,257,19,paper,11)
 const steam=line('M891 348C812 293 921 273 874 231M943 327C892 287 981 232 931 171',silver,13)
 return tray(c,cup,{x:601,top:411,y:514,tilt:-6,d:143,scale:1})+
 c.drift(steam,'steam',3,-17,5.7)+c.drift(place(919,101,heart(red),14,.41),'aroma',4,-19,5.7,.45)
}]
scenes.chemistry=['Field test','Versuchsreihe',
 'Comet watches a very bubbly experiment through safety goggles.',
 'Comet beobachtet durch seine Schutzbrille einen sehr blubbernden Versuch.',c=>{
 const flask=solid('M-44-146H44V-56L131 86Q149 126 116 126H-116Q-149 126-131 86L-44-56Z',sky,10)+
 shape('M-75 22Q-42 9 0 24T74 22L119 97Q126 114 101 114H-101Q-123 114-117 98Z',blue)+
 rect(-58,-154,116,29,6,paper,10)+line('M62 49H32M86 81H44',white,9)+dot(-51,75,14,paper)
 const glasses=rect(-161,-70,322,118,52,'none',19,ink)+rect(-161,-70,322,118,52,'none',10,sky)+
 line('M-125-26L-107-48M112-26L130-48',sky,9)
 return hero(c,191,65,11,.93,7,9)+place(517,349,glasses,-4,.95)+
 arm(395,495,382,592)+c.tilt(place(829,506,flask,-7)+grip(757,469,0,1.17,true),'mix',726,468,-5.7)+
 [[809,278,30],[869,167,40],[949,247,19],[772,110,12]].map(([x,y,r],i)=>c.drift(dot(x,y,r,sky,7,blue),'bubble',6,-20,5.3,i*.42)).join('')
}]
scenes.paint=['Self-portrait','Selbstporträt',
 'Comet paints his perfect disguise, a blue dot on an empty canvas.',
 'Comet malt seine perfekte Tarnung. Ein blauer Punkt auf einer leeren Leinwand.',c=>{
 const easel=line('M724 693L888 122L1036 693M886 227V636',ink,24)+
 rect(717,238,328,317,10,paper,12)+rect(684,553,398,32,8,sand,11)+dot(889,385,68,blue)
 const brush=solid('M594 502L788 385L806 412L625 558Z',red,9)+
 solid('M759 402L817 364L844 399L789 430Z',silver,9)+solid('M811 369Q821 332 876 353Q854 390 837 394Z',blue,7)
 const palette=solid('M-103 6Q-116-69-30-80Q66-90 108-28Q142 29 69 36Q35 40 33 67Q-11 110-72 72Q-115 46-103 6Z',paper)+
 dot(-60,-29,19,red)+dot(-5,-41,19,blue)+dot(56,-15,19,ink)
 return seated(c,238,39,.95,11,11,3)+easel+place(455,548,palette,-18)+grip(472,600,-9)+
 c.tilt(brush+grip(660,506,14,1.08,true),'brush',626,525,6.6,6.8)+shine(c,1048,151,.81)
}]
scenes.guitar=['Air guitar','Luftgitarre',
 'Comet strums a red electric guitar with both eyes closed.',
 'Comet spielt mit geschlossenen Augen auf einer roten E-Gitarre.',c=>{
 const guitar=solid('M-37-62C-69-129-147-104-162-62Q-175-42-227-51C-352-42-343 137-227 131Q-199 121-178 85C-127 16-57 129-2 17L-81 19Z',red)+
 solid('M-34-21L254-23L278-46L356-33L338 22H-32Z',sand)+rect(-120,-25,93,51,7,paper,10)+
 line('M-241-1H331M-241 13H328',ink,6)+line('M-249-18V37',ink,15)+
 [112,156,200,244].map(x=>line('M'+x+'-15v28',ink,6)).join('')
 const hand=c.tilt(grip(-160,13,16,1.16),'strum',-167,10,14,3.8)
 return hero(c,289,11,-7,1,1,1,true)+place(645,474,guitar+hand+grip(151,3,-7,1.03,true),-24)+
 music(c,910,156,9,1,blue)+music(c,311,290,-22,.71,red)
}]
scenes.piano=['Tiny recital','Kleines Konzert',
 'Comet plays a miniature keyboard. One note wanders off.',
 'Comet spielt auf einer winzigen Klaviatur. Eine Note tanzt aus der Reihe.',c=>{
 const keys=rect(305,440,641,215,28,blue,13)+[0,1,2,3,4,5,6,7,8].map(i=>rect(330+66*i,500,67,133,4,white,8)).join('')+
 [0,1,3,4,5,7].map(i=>rect(377+i*66,500,42,79,6,ink,0)).join('')+
 [0,1,2].map(i=>c.glint(dot(825+i*31,471,10,i?paper:red),'play',4.2,.27*i)).join('')
 const hands=c.drift(paw(451,512,3,1.4),'left',22,-19,3.6)+c.drift(paw(721,498,8,1.4,true),'right',-28,15,3.7)
 return hero(c,323,0,14,.935,2,11)+keys+hands+music(c,941,229,14,.98)+music(c,309,178,-11,.86,red)
}]
scenes.magician=['Nothing up my sleeve','Nichts im Ärmel',
 'Comet pulls his own striped tail out of a top hat.',
 'Comet zaubert den eigenen Ringelschwanz aus einem Zylinder.',c=>{
 const hat=solid('M-142-12H142L117 182Q0 214-117 182Z',ink)+
 solid('M-133 41Q0 72 133 41L127 93Q0 124-127 93Z',red,7)+oval(0,0,191,43,stripe,12)+oval(0,-5,137,20,ink)
 const tail=solid('M-23 5C-11-89-101-208-11-256C58-293 96-185 39-180Q4-202 10-149Q56-75 34 8Z',fur,11)+
 line('M-33-85L19-108M-46-151L5-166M-45-215L4-194',stripe,21)
 const wand=line('M431 534L292 256',ink,29)+line('M318 305L292 256',paper,14)
 const w=pieces('Winken')
 const body=c.scarf('Winken')+w('koerper','hinterpfote-links','hinterpfote-rechts','schal')
 return place(215,20,body+c.head(322,272,4,1,10,3))+
 c.tilt(wand+grip(419,498,13,1.14),'wand',416,496,6.6)+arm(621,480,733,527,true)+
 place(858,519,hat+c.tilt(tail,'trick',0,0,7.2,6.9),6)+shine(c,951,205)+shine(c,261,155,.78,true)
}]
scenes.sewing=['Scarf repair','Schalreparatur',
 'Comet mends a red scarf with a very determined stitch.',
 'Comet flickt einen roten Schal mit einem sehr entschlossenen Stich.',c=>{
 const scarf=solid('M341 565Q561 474 790 526T1042 487L991 663Q799 724 635 666Q520 624 385 716Z',red)+
 dashed('M364 589Q541 501 768 550T1023 523',paper,8,'14 19')+
 [0,1,2,3,4].map(i=>line('M'+(1011-i*11)+' '+(512+i*35)+'l66 18',red,15)).join('')
 const needle=solid('M743 594L869 265Q899 187 927 220Q953 244 917 289Z',silver,9)+oval(899,252,11,16,ink)
 const thread=line('M898 244C1002 107 1094 319 942 348Q760 386 764 594',blue,9)
 return hunched(c,234,14,1,23,9,9)+scarf+paw(463,577,-5,1.25)+
 c.tilt(needle+thread+grip(803,478,13,1.1,true),'stitch',765,575,-7.2,6.3)+shine(c,759,154,.74)
}]
scenes.blueprints=['Grand plans','Große Pläne',
 'Comet shows a blueprint for a rocket with an unusually large cat flap.',
 'Comet zeigt den Bauplan einer Rakete mit einer verdächtig großen Katzenklappe.',c=>{
 const plan=rect(-268,-98,536,205,4,blue,11)+
 [-1,1].map(s=>rect(s*263-29,-124,58,248,14,sky,11)+oval(s*263,-121,29,15,paper,8)).join('')+
 line('M-112-30Q0-100 139-2Q0 97-112 28ZM-112-19L-166-55V55L-112 19M-62-44L-102-78H-13L30-44M-62 44L-102 78H-13L30 44',paper,8)+
 dot(62,0,24,'none',8,paper)+line('M-76 21V-14L-54-4L-27-14V21Z',paper,8)
 return carry(c,plan,{look:-11,angle:-6,hs:237,y:493,hy:19})+c.drift(dot(941,186,41),'dot',-16,-11,6)+alert(c,1003,96,7)
}]
scenes.sculptor=['Snow double','Schneedoppel',
 'Comet fits a red scarf onto a slightly smaller snow version of himself.',
 'Comet bindet seinem etwas kleineren Doppelgänger aus Schnee einen roten Schal um.',c=>{
 const snow=dot(0,0,158,white,12)+
 solid('M-117-188L-112-317L-45-266Q0-286 52-265L110-318L119-195Q145-119 0-98Q-135-98-117-188Z',white)+
 dot(-50,-191,15,ink)+dot(43,-191,15,ink)+dot(-3,6,16,ink)+dot(-3,57,16,ink)+
 solid('M-3-171L-62-140L12-149Z',red,7)+
 c.tilt(solid('M89-93L223-146L202-99L242-64L86-67Z',red,9),'ribbon',93,-79,6.8)+
 rect(-126,-124,252,64,32,red,11)
 return seated(c,232,34,.97,9,10,4)+place(841,536,snow)+
 c.tilt(arm(620,487,736,456,true,5,1.11),'tie',619,484,-6.6)+paw(440,539,9,1.09)+
 shine(c,1025,189,.78)+c.drift(dot(746,104,28,sky,8)+dot(315,93,19,sky,7),'snow',8,23,7)
}]
module.exports={scenes,category:'In the studio',category_de:'Im Atelier'}

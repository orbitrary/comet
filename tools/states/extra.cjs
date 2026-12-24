// Free-standing, original scenes for stores, media libraries, teams, help desks and devices.
const {
  ink, stripe, red, blue, white, paper, silver, sky, sand, place, pivot, shape, solid, line, dot, oval, rect, star, dashed, pieces, grip, paw, standing,
  arm, shine, alert, music, letters, heart, globe, box, camera, hero, carry, run, leap, rope, seated, hunched, doze, tray, throwArcs
} = require('./studio.cjs')
const scene={}
scene.cart=c=>{
 const wire=solid('M-263-72H275L217 76H-225Z',sky,12)+line('M-186-72L-157 75M-77-72L-66 75M37-72L30 75M156-72L136 75M-239 3H248',ink,9)
 const frame=line('M-340-144H-286L-207 119H206',ink,23)+line('M-356-144H-298',red,26)+
 [-166,163].map(x=>dot(x,155,35,blue,11)+c.tilt(line('M'+(x-12)+' 155h24',white,9),'wheel',x,155,90,4.4)).join('')
 return c.drift(tray(c,frame+wire,{top:442,y:514,tilt:22,d:144,scale:1.04}),'roll',22,0,6.6)+
  c.drift(line('M205 517H298M243 564H344M271 606H300',blue,10),'speed',-16,0,6.6)+shine(c,937,246,.87)
}
scene.orders=c=>{
 const load=box(535,532,1.05)
 return run(c,195,14,1.02,0,{prop:load})+c.tilt(place(989,229,box(0,0,.62),28),'fall',989,229,9)+
  alert(c,922,104,9)+c.drift(line('M224 606H131M260 654H193',blue,12),'hurry',-25,0)
}
scene.receipt=c=>{
 const scroll=solid('M761 180H953Q1010 180 1005 284L985 575Q975 679 899 679H720L742 649L717 623L741 596L721 562H813L854 282H722Q710 180 761 180Z',paper,12)+
 oval(763,230,41,50,sand,10)+oval(763,230,12,16,ink)+letters(855,253,5,blue,35).replaceAll('h147','h108')+
 line('M836 430H954M847 466H933',ink,9)+star(907,559,39,red)
 return hero(c,177,50,21,.93,9,10)+arm(378,512,370,579)+line("M554 497Q642 528 759 473",ink,77)+
 c.tilt(scroll+grip(773,479,-9,1.13,true),'unroll',781,471,3.8,8.2)+shine(c,249,150,.9,true)
}
scene.favorites=c=>seated(c,337,20,1,-1,0,6,true)+
 c.drift(place(591,501,heart()+grip(-82,0,0,.61)+grip(82,0,0,.61,true),-8,1.73),'hug',0,-11,5.6)+
 c.drift(place(903,185,heart(blue),19,.51),'float',-9,-23,6.4)+shine(c,310,343,.87,true)
scene.history=c=>{
 const clock=dot(0,0,159,paper,14)+[0,90,180,270].map(a=>pivot(0,0,a,line('M0-130V-112',ink,10))).join('')+
 c.tilt(line('M0-90V0L63 34',red,17)+dot(0,0,18,blue,8),'rewind',0,0,-53,7.8)
 return rope(c,144,0,.98,'',-4)+place(869,456,clock,13)+
 c.tilt(line('M710 340Q848 135 1024 301',blue,21)+shape('M723 257L744 365L637 322Z',blue),'repeat',869,456,-10,7.8)+shine(c,1034,653,.78)
}
scene.photos=c=>hero(c,308,34,10,1,1,11)+c.tilt(camera(c,661,414,1.47)+
 grip(486,447,-6,1.1)+grip(815,447,-5,1.1,true),'frame',660,467,-5,7.2)+
 c.glint(star(919,267,71,blue)+star(990,186,31,red),'exposure',8.4)
scene.videos=c=>{
 const board=rect(-189,-71,378,177,11,stripe,12)+line('M-145 26H155M-39 44V80M63 44V80',white,9)+
 c.tilt(rect(-189,-130,378,59,9,ink,10)+[-157,-60,37,134].map(x=>place(x,-125,shape('M0 0H43L13 49H-30Z',white))).join(''),'take',-188,-73,-12,6.7)
 return carry(c,board,{look:-5,angle:5,y:521,hs:185,hy:28})+alert(c,874,285,14)
}
scene.audio=c=>{
 const record=dot(0,0,163,ink)+dot(0,0,130,'none',9,stripe)+dot(0,0,103,'none',9,stripe)+dot(0,0,72,red)+dot(0,0,15,paper)+line('M-120-79Q-95-121-51-135M91 53Q79 80 46 95',sky,9)
 return oval(505,616,170,73,ink)+hunched(c,219,57,1,31,9,11)+c.tilt(place(840,510,record),'spin',840,510,61,7.4)+
 line('M522 535Q543 568 695 510',ink,69)+grip(704,510,11,1.14,true)+paw(448,622,0,1.19)+music(c,824,204,-14)+music(c,964,291,15,.62,red)
}
scene.microphone=c=>{
 const mic=line('M0 12V269M-71 269H71M-89-103V-73A89 89 0 0 0 89-73V-103',ink,19)+
 rect(-57,-180,114,169,57,sky)+line('M-55-104H-18M55-104H18M-55-70H-18M55-70H18',blue,10)
 const mute=dot(967,237,85,red,12)+line('M924 237H1010',white,24)
 return seated(c,287,14,1,17,10,4)+place(838,402,mic)+paw(511,569,-10,1.08)+grip(812,505,-8,1.1,true)+
 c.drift(mute,'silent',-7,-11,6.8)+c.glint(line('M940 394L1001 374M943 425L998 434',red,13),'shh',6.9)
}
scene.team=c=>{
 const dummy=dot(0,-75,59,sky,10)+solid('M-82 80V56Q-82-5 0-5Q82-5 82 56V80Z',sky,10)+
 line('M-17 42H17M0 25V59',blue,12)
 return hero(c,308,20,5,1,10,7)+
 c.tilt(arm(536,498,404,492)+place(328,535,dummy,-9)+grip(395,516),'invite',536,498,-6)+
 c.tilt(arm(748,498,862,488,true)+place(925,535,dummy,9)+grip(851,510,0,1,true),'join',748,498,6,6.6,.5)+
 shine(c,944,239,.86)
}
scene.invites=c=>{
 const plane=solid('M-132-59L164-32L-99 103L-63 7Z',white,11)+solid('M-63 6L164-32L-40 44L-99 103Z',sky,9)
 return leap(c,178,42,.96,1)+c.drift(place(942,184,plane,-17,.94),'glide',30,-25,7.1)+
 c.glint(dashed('M739 155C681 67 868 74 789 105Q734 128 725 85',blue,9,'4 25'),'trail',7.4)
}
scene.contacts=c=>{
 const pad=rect(-174,-132,348,264,16,red,13)+rect(-151,-121,245,242,5,paper,0)+
 [-77,0,77].map(x=>line('M-193 '+x+'h55',ink,19)+line('M-193 '+x+'h55',sky,6)).join('')+
 dot(-37,-34,41,blue)+shape('M-112 75Q-112 13-38 13Q36 13 36 75Z',blue)+
 [-90,-3,82].map(y=>line('M120 '+y+'h23',white,10)).join('')
 return carry(c,pad,{angle:-14,look:22,hs:165,y:501,hy:59})+shine(c,917,247)
}
scene.profile=c=>{
 const frame=rect(-284,-177,568,359,9,'none',32,ink)+rect(-284,-177,568,359,9,'none',16,sky)+
 line('M-230-70V-130H-166M166-130H230V-70M-230 70V130H-166M166 130H230V70',blue,16)
 return seated(c,349,14,.98,-10,-6,2)+c.tilt(place(617,308,frame,-9)+grip(420,511,14,1.19)+grip(848,450,-9,1.07,true),'portrait',620,314,6.3,7.6)+
 c.drift(star(991,165,47,red),'glow',3,-13)
}
scene.tickets=c=>{
 const ticket=solid('M-209-98H209V-37A37 37 0 0 0 209 37V98H-209V37A37 37 0 0 0-209-37Z',paper)+
 dashed('M74-93V93',red,13,'8 23')+star(-58,0,75,red)+line('M110-54V54M139-54V23',blue,12)
 return run(c,212,31,1,0,{prop:place(546,496,ticket,-15,.94)})+throwArcs(c,244,219)+
 c.drift(place(1014,199,ticket,33,.37),'stub',-19,-26)
}
scene.expired=c=>{
 const link=rect(-104,-45,208,90,45,'none',41,ink)+rect(-104,-45,208,90,45,'none',20,sky)
 return hero(c,325,24,10,1,1,11)+
 c.tilt(place(464,500,link,19)+grip(455,548,11,1.05),'break-left',514,520,11,6)+
 c.tilt(place(782,492,link,-23)+grip(791,544,-4,1.05,true),'break-right',730,520,-10,6)+
 c.glint(line('M592 490L572 455M643 482L657 450M613 565V605M589 555L562 593M641 556L670 590',blue,13),'break',6)
}
scene.verify=c=>{
 const envelope=solid('M-208-54L-10-194Q0-200 9-194L208-54V143H-208Z',red)+
 c.drift(rect(-170,-143,340,270,11,paper,10)+line('M-70-68L-16-14L80-111',blue,26),'letter',0,-30,6.7)+
 solid('M-208-54L0 63L208-54V143H-208Z',sky,12)+line('M-208 143L-61 36M208 143L66 32',ink,10)
 return hunched(c,184,13,1,24,8,7)+place(792,519,envelope,4)+paw(473,615,7,1.2)+grip(599,553,13,1.09,true)+shine(c,943,187)
}
scene.blocked=c=>{
 const stop=solid('M-92-230H92L230-92V92L92 230H-92L-230 92V-92Z',red,13)+
 line('M-79-202H79L202-79V79L79 202H-79L-202 79V-79Z',white,11)+rect(-141,-37,282,74,26,white,0)
 return place(391,11,standing(c),0,.95)+c.tilt(c.head(829,275,37,.9,8,6),'caught',742,412,-7,7.1)+
 place(523,389,stop,-8)+grip(757,411,4,1.1,true)+grip(711,580,-16,1.05,true)+alert(c,1018,114)
}
scene.sync=c=>{
 const cloud=solid('M387 661C238 661 225 455 420 466Q563 433 681 509C729 392 915 411 935 502C1092 501 1087 666 951 666Z',sky,11)
 const pause=dot(0,0,99,blue,12)+line('M-27-35V35M27-35V35',white,28)
 return doze(c,289,20,1,0,place(-289,-20,cloud))+c.drift(place(913,288,pause,11),'pause',1,-20)+shine(c,874,116,.85,true)
}
scene.storage=c=>{
 const d=rect(-219,-58,438,116,22,stripe,12)+line('M-168-13H-72M-168 14H-109',white,12)+
 [68,113,158].map(x=>dot(x,0,14,sky)).join('')
 const drives=place(0,55,d)+place(0,-62,d)+c.glint(dot(158,-62,19,red),'full',5.9)
 return tray(c,drives,{y:565,top:445,tilt:-6,d:165,scale:1.04})+alert(c,949,492,21)+
 c.drift(place(302,284,solid('M-58-84H22L58-48V84H-58Z',paper)+line('M22-84V-48H58M-31-18H32M-31 13H14',blue,9),-30),'spill',-13,24)
}
scene.corrupt=c=>{
 const left=solid('M-145-130H-11L-62-47L-13-34L-79 45L-20 62L-52 130H-145Z',white)+line('M-115-83H-72M-115-57H-94M-115 81H-83',silver,10)
 const right=solid('M40-130H78L145-63V130H8L35 38L-22 24L39-56L-3-69Z',paper)+solid('M78-130V-63H145Z',sky,9)+line('M63-22H111M55 8H111M68 38H111',blue,10)
 return hero(c,315,24,-4,1,-3,12)+
 c.tilt(place(591,531,left,-12)+grip(434,579),'tear-left',439,560,-7)+
 c.tilt(place(694,525,right,7)+grip(827,570,0,1,true),'tear-right',820,570,8)+
 c.glint(line('M584 402L571 368M637 393L644 366',red,11),'tear',6)+shine(c,920,288,.85)
}
scene.archive=c=>{
 const k=pieces('Kiste')
 const feet=place(-1127,0,c.tail('Kiste',-8)+c.scarf('Kiste',-4)+
   c.tilt(k('hinterpfote-links'),'kick',1682,336,7,4.4)+c.tilt(k('hinterpfote-rechts'),'flail',1835,337,-9,4.4,.4)+k('koerper'))
 const drawer=rect(360,414,541,269,29,blue,12)+rect(387,439,487,219,19,sky,10)+rect(512,488,239,90,12,paper,11)+line('M559 534H701',ink,16)
 return oval(622,409,264,46,ink)+feet+drawer+c.tilt(rect(879,300,88,396,17,silver,11),'lid',933,694,11)+alert(c,985,211,-9)
}
scene.reports=c=>{
 const graph=rect(592,316,413,322,12,paper,12)+line('M655 369V581H943',ink,13)+
 [42,88,170].map((h,i)=>c.drift(rect(688+i*88,560-h,56,h,5,i===2?red:blue,0),'bar',0,-20,5.6,.54*i)).join('')
 return hunched(c,158,12,.98,19,9,9)+graph+paw(373,596,-6,1.3)+
 c.tilt(line('M494 602L840 382',ink,17)+dot(840,382,22,blue,9)+grip(573,545,16,1.12,true),'present',571,545,8,6.9)+shine(c,946,210,.81)
}
scene.tasks=c=>{
 const pad=rect(-155,-137,310,274,11,sand)+rect(-130,-115,260,227,7,paper,0)+rect(-62,-160,124,66,14,blue,10)+
 [-45,20,85].map(y=>place(-98,y,line('M0-14L14 0L45-32',blue,13)+line('M73-12H182',ink,9))).join('')
 return seated(c,256,7,1,17,11,9)+place(831,492,pad,8)+paw(451,540,-6,1.08)+
 c.tilt(place(753,505,solid('M-17 0L0 54L17 0V-133H-17Z',red,10)+line('M-16-98H16',paper,8),-61,1.35)+grip(649,445,3,1.11,true),'tick',653,451,-10)+shine(c,897,202)
}
scene.location=c=>{
 const pin=solid('M0 110Q-93 13-93-39A93 93 0 1 1 93-39Q93 13 0 110Z',red)+dot(0,-39,40,paper,10)
 const terrain=solid('M387 551L555 574L776 515L991 548L1071 724L825 684L604 738L288 678Z',sky)+
 line('M555 574L604 738M776 515L825 684',ink,9)+dashed('M389 640C556 687 575 575 688 646Q716 670 897 631',blue,12,'6 21')
 return hunched(c,184,-5,1,29,9,10)+terrain+paw(451,582,-7,1.17)+arm(550,469,643,504,true)+
 c.drift(place(901,483,pin,4,1.13),'pin',3,-21,6.6)+dot(915,636,18)+alert(c,1022,295,4)
}
scene.weather=c=>{
 const umbrella=solid('M-343 70C-286-152 271-167 343 70Q217 13 139 70Q0 24-139 70Q-218 13-343 70Z',red,12)+
 solid('M-139 70Q-126-38 0-99Q127-39 139 70Q0 24-139 70Z',paper,9)+line('M0-96V-130',ink,15)
 const drops=[[-308,239],[-390,359],[289,152],[365,236],[324,343],[-345,510]].map(([x,y],i)=>c.drift(place(x+622,y+76,line('M0 0L-16 46',blue,13)),'rain',-9,24,3.8,.4*i)).join('')
 return drops+seated(c,344,104,.865,19,8,-9)+
 c.tilt(line('M774 173L747 601Q737 654 695 621',ink,18)+place(674,199,umbrella,9,1.03)+grip(755,524,7,1.04,true),'shelter',750,530,4)+paw(467,562,-2,1.09)
}
scene.battery=c=>{
 const cell=rect(-241,-99,482,198,28,paper,14)+rect(240,-43,32,86,9,silver,11)+
 c.glint(rect(-210,-72,67,144,11,red,0),'charge',5.8)+
 shape('M38-67L-33 10H8L-11 71L71-14H29Z',blue)
 return doze(c,299,22,1,0,place(308,522,cell,-4,1.08))+c.drift(star(930,371,41)+star(979,290,27,red),'doze',-6,-18)
}
scene.language=c=>{
 const bubble=solid('M-118-78H118Q138-78 138-58V50Q138 70 118 70H-51L-110 112L-98 70H-118Q-138 70-138 50V-58Q-138-78-118-78Z',blue)
 return seated(c,299,35,1,5,10,-10)+grip(488,461,18,1.07)+paw(684,567,6,1.07,true)+
 c.drift(place(927,201,bubble+globe(0,-6,.49),7),'translate',5,-14)+
 c.tilt(place(302,309,solid('M-89-58H89V58H38L49 92L4 58H-89Z',paper)+line('M-51-18H51M-51 15H11',red,11),-18),'reply',344,376,6)
}
scene['coming-soon']=c=>{
 const cone=solid('M-157 114L-34-174H34L157 114Z',red,12)+shape('M-88-32L-64-92H64L88-32ZM-136 82L-111 21H111L136 82Z',white)+rect(-187,101,374,54,18,blue,11)
 const barricade=rect(-313,-60,626,120,14,paper,10)+[-265,-110,45,200].map(x=>place(x,0,shape('M-32 54L26-54H100L42 54Z',red))).join('')
 return hero(c,219,42,21,.94,9,9)+place(880,522,cone,6)+
 c.tilt(place(539,532,barricade+grip(-163,2,7,1.02)+grip(144,2,0,1.02,true),-10),'barrier',534,523,-4.5,6.6)+
 c.glint(dot(904,333,27,red,9)+line('M901 268V238M949 288L969 263M851 288L830 263',blue,11),'warning',6)
}
module.exports=scene

const {ink,fur,stripe,red,blue,white,paper,silver,sky,sand,group,place,pivot,shape,solid,line,dot,oval,rect,star,dashed,tag,pieces,grip,paw,standing,arm,shine,alert,music,letters,heart,globe,mug,flag,box,camera,hero,carry,run,leap,rope,seated,paws,hunched,doze,tray,throwArcs}=require('../states/studio.cjs')
const scenes={}
scenes.boat=['Paper captain','Papierkapitän',
 'Comet sails a paper boat past the blue dot.',
 'Comet steuert ein Papierboot am blauen Punkt vorbei.',c=>{
 const hull=solid('M-417-142L-197 88H196L417-142L0-21Z',white,13)+
 solid('M-231 53L0-120L227 53Z',sky,10)+solid('M-417-142L0-21L417-142L196 88H-197Z',paper,12)+
 line('M-190 85L0-21L192 85',ink,9)
 const sail=place(849,364,flag(c,red),-2,.78)
 const sailor=oval(0,0,219,92,ink)+c.head(0,-201,2,1.04,9,10)+place(0,40,hull)+paws(-163,-27,332,1.29)
 const waves=line('M217 705Q250 730 292 705Q329 730 368 705M413 726Q456 749 492 726Q532 749 571 726M849 703Q889 727 929 703Q969 727 1010 703',blue,10)
 return c.tilt(sail+place(625,530,sailor),'rock',641,531,3.8,7.3)+c.drift(waves,'sea',18,-6,6.6)+c.drift(dot(229,638,37),'buoy',13,-16,6.3)
}]
scenes.balloon=['Lighter than air','Leichter als Luft',
 'Comet catches a balloon. His back paws leave the ground.',
 'Comet fängt einen Luftballon. Die Hinterpfoten verlieren den Boden unter sich.',c=>{
 const balloon=solid('M0 153C-196 27-133-151 0-151C146-151 187 26 0 153Z',blue,12)+
 solid('M0 147L-19 179H20Z',blue,9)+line('M-84-50Q-78-90-34-102',sky,16)+star(23,8,66,paper)
 const flying=c.tilt(line('M799 339L921 167',ink,7)+place(959,35,balloon,14,.86),'float',799,343,5,7.2)
 return c.drift(flying,'up',8,-14,6.7)+leap(c,198,115,.92,0)+
 c.drift(line('M413 799H535M379 840H451M795 733H948',silver,12),'horizon',-19,4,7.4)+shine(c,514,145,.96,true)
}]
scenes.icecream=['Three scoops','Drei Kugeln',
 'Comet balances three scoops of ice cream. The top scoop is making a break for it.',
 'Comet balanciert drei Eiskugeln. Die oberste beginnt ihre Flucht.',c=>{
 const cone=solid('M-92-116H92L0 98Z',sand,10)+
 line('M-68-77L42-14M-38-16L20 21M62-61L-30-10M38-1L-14 28',ink,7)+
 rect(-103,-123,206,35,12,paper,9)+dot(0,-174,84,red,11)+dot(-22,-287,76,paper,10)+
 c.tilt(dot(19,-388,71,sky,11)+star(23,-401,32,blue),'scoop',-16,-306,11,6.3)
 return hero(c,201,27,6,1,13,-8)+c.tilt(place(866,531,cone,6)+arm(621,518,828,516,true,13,1.12),'balance',791,516,-5,7.1)+
 arm(425,510,400,554)+alert(c,1005,72,29)
}]
scenes.surf=['On the crest','Auf der Welle',
 'Comet balances on a red surfboard as a blue wave curls behind him.',
 'Comet balanciert auf einem roten Surfbrett. Hinter ihm rollt eine blaue Welle heran.',c=>{
 const wave=solid('M166 742Q343 706 330 550Q252 333 405 300Q307 414 540 556Q731 684 1060 733Q770 800 630 752Q365 811 166 742Z',blue)+
 line('M280 738Q363 732 384 690M410 729Q472 710 469 677M644 717Q727 738 757 716',sky,13)
 const board=solid('M-416-33Q-272 25 0-10Q343-60 416-97Q376-19 224 10Q-256 96-416-33Z',red,12)+
 solid('M-250 30Q-267 112-296 134L-307 27Z',paper,8)
 const stance=hero(c,309,62,4,.86,8,10)+arm(479,468,309,406,false,-36,1.09,true)+arm(704,482,844,365,true,12,1.09,true)+
 place(635,659,board,-1)
 return wave+c.tilt(stance,'ride',626,654,3.1,7.7)+c.drift(dot(240,424,23,sky,8)+dot(184,338,14,sky,7),'spray',-14,-26,5.7)+shine(c,975,254,.78)
}]
scenes.skate=['Kickflip','Kickflip',
 'Comet leaps above a skateboard. The landing is still an open question.',
 'Comet springt über ein Skateboard. Die Landung ist noch ungeklärt.',c=>{
 const wheels=[-165,141].map(x=>dot(x,81,39,blue,11)+c.tilt(line('M'+(x-12)+' 81h24',white,10),'spin',x,81,126,6.4)).join('')
 const board=wheels+solid('M-282-41Q-247 0-175 0H175Q247 0 282-41L295 0Q239 44 175 44H-175Q-239 44-295 0Z',red,11)+star(0,21,19,paper)
 return leap(c,262,-46,.89,2)+c.tilt(place(670,655,board,-15),'flip',642,642,14,6.6)+
 throwArcs(c,280,614)+c.drift(dot(1031,453,42),'dot',-8,20)+shine(c,969,154,.9)
}]
scenes.hammock=['Off duty','Feierabend',
 'Comet sleeps in a hammock between two stars.',
 'Comet schlummert in einer Hängematte zwischen zwei Sternen.',c=>{
 const sling=solid('M-440-186Q0 198 441-186Q289 198 0 189Q-289 198-440-186Z',red,12)+
 line('M-348-28Q-23 322 348-28',paper,13)
 const cords=line('M162 184L203 322M223 218L204 322M1037 321L1031 199M1037 321L1092 194',ink,11)
 return cords+star(182,185,109,paper,5)+star(1058,179,93,paper,5)+
 c.drift(doze(c,304,54,1.03,0,place(306,414,sling,-1)),'sway',4,8,7.8)+c.drift(dot(852,690,32),'dot',6,18)+shine(c,485,181,.74)
}]
scenes.birthday=['Make a wish','Wünsch dir was',
 'Comet closes his eyes in front of a cake with one flickering candle.',
 'Comet schließt vor einer Torte mit einer flackernden Kerze die Augen.',c=>{
 const cake=oval(0,115,264,34,sky,11)+rect(-213,-54,426,161,22,sand,12)+
 line('M-207 42H207',red,17)+
 solid('M-224-68Q-220-110 0-110T224-68V-16Q195 41 156-12Q122-66 89-11Q54 46 11-11Q-19-47-58-11Q-101 39-132-7Q-154-55-182-11Q-219 39-224-12Z',paper,11)+
 rect(56,-228,41,134,6,blue,9)+line('M63-188L90-200M63-147L90-159',paper,10)+
 c.tilt(solid('M81-242Q23-250 77-339Q130-249 81-242Z',red,8),'flame',81,-242,10,4.4)
 return seated(c,226,32,.98,1,0,0,true)+place(807,578,cake)+paw(471,579,-7,1.12)+grip(606,558,-4,1.11,true)+
 shine(c,988,123)+c.drift(star(310,193,33,red),'wish',3,-10)
}]
scenes.present=['Special delivery','Sonderlieferung',
 'Comet runs with a wrapped present. The bow is coming undone.',
 'Comet rennt mit einem Geschenk los. Die Schleife löst sich schon.',c=>{
 const bow=solid('M0 0C-263-6-127-176 0 0C127-176 263-6 0 0Z',red,10)+
 dot(0,-3,26,red,9)
 const gift=rect(-138,-123,276,258,17,blue)+rect(-155,-122,310,64,11,sky)+rect(-34,-122,68,257,5,red,8)+
 c.tilt(place(76,-121,bow,17,.67),'bow',0,-128,-9,6.6)
 return run(c,188,12,1,0,{prop:place(575,520,gift,-5,.92)})+
 c.drift(line('M159 512H238M195 553H283M124 638H202',blue,11),'dash',-18,0,5.9)+
 c.drift(place(1002,194,solid('M-53-71H16L53-34V71H-53Z',paper)+star(0,14,36,red)+dot(-20,-43,9,ink),34),'tag',-16,-24)
}]
scenes.campfire=['Campfire','Lagerfeuer',
 'Comet roasts one marshmallow over a tiny fire.',
 'Comet röstet einen Marshmallow über einem winzigen Feuer.',c=>{
 const logs=place(0,0,rect(-153,-28,306,58,27,sand,11),19)+place(0,0,rect(-153,-28,306,58,27,sand,11),-19)
 const flame=solid('M0 6C-100 10-144-57-67-174Q-56-112-43-151Q-33-231 5-271Q21-180 62-150Q81-140 89-184C157-99 109 10 0 6Z',red,11)+
 shape('M-7-11Q-63-33-17-107Q2-140 0-162Q110-36-7-11Z',paper)
 return seated(c,232,18,.96,10,11,7)+place(944,660,logs+c.tilt(flame,'embers',0,0,4.3,4.8))+
 c.tilt(line('M539 541L993 314',ink,14)+place(928,346,rect(-53,-38,106,76,15,white,9),-27)+
 grip(634,493,-5,1.14,true),'toast',633,497,4.8,7.5)+paw(436,567,8,1.08)+c.drift(star(1017,226,25,red)+star(880,191,37),'sparks',-12,-28)
}]
scenes.read=['One more chapter','Noch ein Kapitel',
 'Comet reads a book by starlight. A blue bookmark peeks out below.',
 'Comet liest im Sternenlicht. Unten lugt ein blaues Lesezeichen hervor.',c=>{
 const book=solid('M0-57Q-67-126-221-127V87Q-93 87 0 134Q93 87 221 87V-127Q67-126 0-57Z',paper,12)+
 solid('M0-50L-247-106V97L0 156L247 97V-106Z',red,11)+line('M0-44V148',ink,10)+star(117,4,57,paper)+
 solid('M67 146V215L98 194L126 211V128Z',blue,9)
 return seated(c,364,0,.98,13,-1,12)+c.tilt(place(614,453,book+grip(-229,5,11,1.09)+grip(229,4,-3,1.09,true),-4),'page',610,465,3.1,7.6)+
 c.glint(star(922,208,69,blue)+star(981,118,32,red),'reading-light',7)
}]
module.exports={scenes,category:'Time off',category_de:'Freizeit'}

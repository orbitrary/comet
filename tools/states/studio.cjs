// Stage dimensions are 1280 × 800. The body and props are assembled in
// local coordinates, so a tilt uses a shoulder pivot instead of a page pivot.
const f=require('./figur.cjs')
const {ink,fur,stripe,red,blue,white,paper,silver,sky,sand,group,place,pivot,shape,solid,line,dot,oval,rect,star,dashed,tag,pieces,grip,paw,standing}=f
const arm=(ax,ay,x,y,flip=false,angle=0,k=1,open=false)=>{
 const sx=(ax+x)/2+(flip?14:-14),sy=(ay+y)/2+24
 return line('M'+ax+' '+ay+'Q'+sx+' '+sy+' '+x+' '+y,ink,65*k)+(open?paw:grip)(x,y,angle,k,flip)
}
const shine=(c,x,y,s=1,flip=false)=>place(x,y,c.glint(star(0,0,38)+star(flip?-61:61,-54,20,red),'spark',6.3,.8),0,s)
const alert=(c,x,y,angle=0)=>place(x,y,c.glint(line('M-16-5L-28-56M16 8L44-35M38 43L85 30',blue,14),'notice',7.4),angle)
const music=(c,x,y,angle=0,k=1,color=blue)=>c.drift(place(x,y,line('M-26 26V-34L34-48V12',color,16)+oval(-43,30,27,19,color)+oval(17,17,27,19,color),angle,k),'notes',8,-22,4.7)
const letters=(x,y,n=3,color=blue,step=34)=>[...Array(n)].map((_,i)=>place(x,y+i*step,line('M0 0h'+(i===n-1?82:147),color,11))).join('')
const heart=(color=red)=>solid('M0 82C-12 71-106 10-98-44Q-81-109 0-58Q81-109 98-44C106 10 12 71 0 82Z',color,9)+line('M-76-29Q-74-58-45-53',white,10)
const globe=(x=0,y=0,k=1)=>place(x,y,dot(0,0,119,sky,10)+oval(0,0,63,119,'none',9,blue)+line('M-104-44Q0-8 104-44M-104 44Q0 8 104 44',blue,9),-19,k)
const mug=(color=paper)=>solid('M39-37H79C118-37 120 33 65 35H43Z',paper,9)+solid('M-80-60H70V8Q70 64 5 64H-19Q-80 64-80 8Z',color)+star(-4,0,34,color===blue?paper:blue)
const flag=(c,color=blue)=>line('M0 230V-174',ink,15)+dot(0,-181,18,red,7)+
 c.tilt(solid('M0-157C75-223 132-91 206-160V-25C135 44 66-77 0-21Z',color)+star(87,-89,46,paper),'fabric',0,-93,4,6.6)
const box=(x,y,k=1)=>place(x,y,rect(-124,-108,248,216,15,sand)+shape('M-117-25H117V-70H-117Z',paper)+
 line('M-122-25H122',ink,10)+solid('M-28-108V13L0-2L28 13V-108Z',red,9)+
 line('M-88 41V80M-101 56L-88 41L-75 56M-51 41V80M-64 56L-51 41L-38 56',blue,9),0,k)
const camera=(c,x,y,k=1)=>place(x,y,
 solid('M-105-58H-67L-42-92H38L57-58H105Q127-58 127-38V67Q127 88 105 88H-105Q-127 88-127 67V-38Q-127-58-105-58Z',blue)+
 dot(2,10,68,paper,11)+dot(2,10,47,ink)+line('M-21 7Q-18-15 3-14',white,11)+
 c.glint(dot(88,-20,13,red),'flash',5.7)+line('M-103-27H-80',sky,10),0,k)
// Facing right, feet planted. x,y refer to the unrotated left edge and floor offset.
function hero(c,x=310,y=15,angle=8,k=1,dx=2,dy=6,closed=false){
 return place(x,y,standing(c)+c.tilt(c.head(322,272,angle,.99,dx,dy,closed),'nod',345,414,angle<0?4:-4,7.2),0,k)
}
function carry(c,item,{x=636,y=497,k=1,angle=-6,hs=165,hy=0,look=17,closed=false,offset=0}={}){
 const obj=item+grip(-hs,hy,8,1.08)+grip(hs,hy,-4,1.08,true)
 return hero(c,310+offset,18,look,1,1,9,closed)+c.tilt(place(x,y,obj,angle,k),'hold',x,y,3.8,6.8,-.4)
}
function run(c,x=236,y=24,k=1,tilt=0,options={}){
 const p=pieces('Post')
 const runner=c.tail('Post')+c.scarf('Post',8)+p('hinterpfote-rechts','hinterpfote-links','koerper','schal')+
  (options.head||c.namedFace('Post'))+(options.prop||'')+(options.hands||p('pfote-links','pfote-rechts'))
 return c.drift(place(x,y,runner,tilt,k),'run',11,-10,3.7)
}
function leap(c,x=200,y=50,k=.96,angle=0,prop='',gesture=true){
 const s=pieces('Sprung')
 const action=c.tail('Sprung',8)+c.scarf('Sprung',-5)+s('hinterpfote-rechts','hinterpfote-links','koerper','schal')+
  c.namedFace('Sprung')+s('pfote-links')+prop+(gesture?c.tilt(s('pfote-rechts'),'stretch',597,303,-6.7,5.7):'')
 return c.drift(place(x,y,action,angle,k),'leap',9,-16,6.7)
}
function rope(c,x=246,y=0,k=1,prop='',angle=0){
 const p=pieces('Seil')
 const swing=p.edit('akrobat',{kopf:c.namedFace('Seil'),'schal-ende':c.scarf('Seil')})+prop
 return place(x,y,p('seil')+c.tilt(pivot(373,109,angle,swing),'hang',373,109,3.9,6.1),0,k)
}
function seated(c,x=354,y=27,k=1,look=3,dx=1,dy=3,closed=false){
 const s=pieces('Suche')
 return place(x,y,group('translate(-800 0)',c.tail('Suche')+c.scarf('Suche')+s('koerper','hinterpfote-links','hinterpfote-rechts','schal'))+
 c.tilt(c.head(272,302,look,.995,dx,dy,closed),'gaze',279,454,-5.7,7),0,k)
}
function paws(x=545,y=547,d=183,k=1){
 return paw(x,y,-4,k)+paw(x+d,y-11,6,k,true)
}
function hunched(c,x=280,y=30,k=1,look=21,dx=9,dy=10){
 const p=pieces('Code')
 return place(x,y,c.tail('Code')+c.scarf('Code')+p('koerper','schal')+
   c.tilt(c.head(318,277,look,.97,dx,dy),'inspect',322,417,5,7.2),0,k)
}
function doze(c,x=282,y=19,k=1,angle=0,prop=''){
 const p=pieces('Schlaf')
 return place(x,y,p('koerper')+c.scarf('Schlaf')+p('schal')+
  c.drift(p('kopf'),'breathe',2,9,5.2)+c.tail('Schlaf',-3)+prop+p('pfote-links','pfote-rechts'),angle,k)
}
function tray(c,obj,{x=640,y=524,top=395,tilt=13,eyes=6,d=143,scale=1,back='',under=''}={}){
 const peek=oval(x,top+36,207*scale,70,ink)+c.drift(c.head(x,top-125,tilt,scale,3,eyes),'peek',4,-17,6.3)
 return back+peek+under+place(x,y,obj)+c.tilt(paws(x-d,top,d*2,1.24),'clutch',x,top,2,6.6)
}
function throwArcs(c,x=243,y=152){
 return c.drift(place(x,y,line('M-5 35Q44 4 91 0M-16 99Q-6 69 43 53',blue,11),-11),'swoosh',6,1)
}
module.exports={...f,arm,shine,alert,music,letters,heart,globe,mug,flag,box,camera,hero,carry,run,leap,rope,seated,paws,hunched,doze,tray,throwArcs}

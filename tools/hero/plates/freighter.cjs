'use strict'
const {P,L,E,T}=require('../brush.cjs')

// A sunlit dorsal edge, a dark underside and only a few patches of surviving paint.
function forebody(c){
 const shell=P(c.k,'M-151 1Q-149-5-130-10L-101-19L-74-38L-49-39L-32-31L-35-20L-28-14L-36-12L-33-2L-29 1L-34 25H-135Z')+
 P(c.w,'M-150 0Q-145-6-127-10L-100-19L-73-37L-51-38L-36-31L-42-23L-37-22L-43-13L-52-12L-49-7L-112 1Z')+
 P(c.i,'M-147-2L-100-19L-74-38L-50-39L-43-35L-70-34L-98-17Z')+
 P(c.q,'M-148 1L-97-3L-69-7L-38-11L-42-4L-32 0L-35 17H-128Z')+
 P(c.r,'M-144-1L-99-9L-60-12L-66-7L-132 2Z')+
 P(c.v,'M-142-1L-99-9L-62-12L-88-8Z')+
 P(c.d,'M-121 5L-81 4L-63-4L-42-5L-52 15H-98Z')
 const glass=P(c.k,'M-101-15L-73-34L-50-34L-63-17Z')+
 P(c.b,'M-92-18L-72-31H-55L-65-20Z')+
 P(c.f,'M-90-18L-72-31H-64L-82-18Z M-74-19L-60-31H-56L-68-20Z')+
 L(c.k,2.1,'M-70-32L-80-17')+
 L(c.i,1.1,'M-99-13L-72-15')
 const broken=P(c.h,'M-37-32L-32-31L-35-20L-28-14L-39-15L-42-21L-38-26Z')+
 P(c.q,'M-55-14L-50-20L-46-20L-50-15Z')+
 L(c.f,1.2,'M-74-4H-68M-62-5H-60')
 return shell+glass+broken
}

// Unequal spacing and a torn third hoop expose the sky through the cargo hold.
function hold(c){
 const keel=P(c.k,'M-44-1L-13-3L3 2L38-4L47 18L-41 22Z')+
 L(c.q,2.7,'M-46 6L20 8L39 3M-34-3L-9-5M4-3L38-7')+
 L(c.dark?c.q:c.h,1.6,'M-38-21Q-9 13 32-19M-11-23Q-6-9 21-10')
 const hoop=P(c.k,'M-8 9Q-14-19-5-28L2-28Q11-25 13 7H8Q7-18 1-23H-2Q-8-17-2 9Z')+
 P(c.q,'M-8 8Q-15-20-5-28L2-28Q-8-24-5 7Z')+
 L(c.w,1.7,'M-10-12Q-9-26-5-28H1')+L(c.dark?c.q:c.d,1.3,'M3-26Q10-19 12-1')
 const split=P(c.k,'M-6 7L-7-17L-3-14L-1-18L1 8ZM9 8L11-22L15-20L14 10Z')+
 L(c.dark?c.w:c.u,1.8,'M-7 1V-16L-4-14')
 return keel+T(-22,0,hoop,-9,1.05)+T(-3,1,hoop,-2,.99)+T(12,1,split,12)+T(27,0,hoop,-5,.93)
}

function fin(c){
 const plate=P(c.k,'M39-18L68-38L101-81L123-81L116-54L119-52L109-13Z')+
 P(c.r,'M44-20L70-40L102-81L121-81L111-55L114-54L97-21Z')+
 P(c.o,'M63-24L102-54L112-73L121-81L111-55L114-54L97-21Z')+
 P(c.v,'M56-28L69-39L101-81L122-81L103-77L84-53Z')
 const stripe=P(c.i,'M78-51L116-67L113-60L71-42Z')+
 P(c.w,'M68-37L109-55L108-52L81-39Z')+
 P(c.k,'M113-45L102-39L108-38L103-30L111-32Z')+P(c.o,'M96-64L106-73L102-66Z')
 return T(0,-2,plate+stripe,0,.94)
}

function stern(c){
 const casing=P(c.k,'M32-27L48-30L85-29L109-19L118 19L37 21L31 7L36-4L27-12L36-17Z')+
 P(c.q,'M34-26L49-29L87-28L107-18L90-3L42-1L31-12L38-15Z')+
 P(c.w,'M32-27L48-30L87-29L105-20L72-21L65-17L48-17L43-21L36-19Z')+L(c.dark?c.i:c.u,1.3,'M33-27L48-30L86-29')+
 P(c.i,'M32-27L49-30L85-29L62-27L68-26L40-24Z')+
 P(c.r,'M40-14L77-15L74-9L44-9Z')+
 L(c.h,1.6,'M54-26H59M63-26H66')+P(c.q,'M70-19L74-22L81-22L80-20Z')
 const engine=P(c.k,'M69-11L80-21H118V21H86L69 14Z')+
 P(c.q,'M70-10L81-20H114L109-8L71-3Z')+
 P(c.w,'M72-12L81-20H116L108-17L87-16Z')+
 P(c.h,'M72 2H111L108 8H76Z')+
 L(c.k,2.2,'M90-18Q83-8 88 8M96-18Q89-8 94 9')+
 E(c.k,117,0,13.7,21.5)+E(c.q,118,-1,12.9,20.5)+E(c.k,120,0,10.1,17.8)+
 E(c.dark?c.q:c.h,120,0,7.8,13.3)+E(c.k,121,1,6.6,11.8)+
 L(c.w,1.8,'M105-7Q107-22 117-21Q120-21 123-18')+L(c.dark?c.b:c.q,1.5,'M121-14Q128-11 128 2')
 const foil=P(c.k,'M40-1L71-4L84 17L80 26L56 13Z')+
 P(c.h,'M40-1L69-4L79 14L74 10L69 13Z')+
 P(c.a,'M40-1L68-4L66-1L54 1Z')
 return fin(c)+casing+engine+foil
}

module.exports=function freighter(c,x,y,scale,tilt){
 const faded={...c,k:c.d,q:c.dark?'#776075':'#60455A',w:c.dark?'#D69782':'#F9D7AC',i:c.w,f:c.dark?c.w:'#9FC8E7',b:c.dark?'#66A4CC':'#3A729E',r:c.dark?'#CF5951':'#D44E3B'}
 return T(x,y,hold(faded)+stern(faded)+forebody(faded),tilt,scale)
}

/* Horizonte. Native SVG panoramas. Artboard 1200 x 440. */
const C=(x,y,r,f)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>'
const R=(x,y,w,h,f,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'"/>'
const P=(f,d,o=1)=>'<path fill="'+f+'" d="'+d+'"'+(o===1?'':' opacity="'+o+'"')+'/>'
const L=(f,w,d)=>'<path fill="none" stroke="'+f+'" stroke-width="'+w+'" d="'+d+'" stroke-linecap="round" stroke-linejoin="round"/>'
const G=(t,a)=>'<g transform="'+t+'">'+a+'</g>'
const M=(x,y,a,s=1)=>G('translate('+x+' '+y+') scale('+s+')',a)
const A=(x,y,a,v)=>G('rotate('+v+' '+x+' '+y+')',a)
const num=x=>Math.round(x*100)/100
const sp=(x,y,r,f)=>M(x,y,P(f,'M0 -1Q.1 -.13 1 0Q.1 .1 0 1Q-.1 .1 -1 0Q-.13 -.1 0 -1Z'),r)
const stars=(a,c)=>a.map(([x,y,r,f])=>r<4?C(x,y,r,f||c):sp(x,y,r,f||c)).join('')
const layer=(name,s)=>'<g data-layer="'+name+'">'+s+'</g>'
const E=(x,y,a,b,f)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'"/>'
const draw=(key,d=false)=>{
 const sky=d?'#101D33':'#FFF9EF',n=d?'#060F22':'#101D33',w='#FFF9EF',red=d?'#FF5041':'#F33E2E',blue=d?'#76B8FF':'#1559E9',lit=d?'#CDE2FF':'#FFFEFA'
 return layer('sky',R(0,0,1200,440,sky))+({garten,ring,sturm,dunkelstern})[key]({d,sky,n,w,red,blue,lit,dots:d?lit:n})
}
module.exports={draw}

function garten({d,n,w,red,blue,lit,sky,dots}){
 const pale=d?'#234656':'#BAE5DC',sea=d?'#1D646B':'#6DBBB3',mid=d?'#163C50':'#267887',deep=d?'#0D263B':'#16455C',mint=d?'#71F5CC':'#72EDC0',jade=d?'#21C398':'#049C77',glass=d?'#235D72':'#A1E0E2',canopy=d?'#167E79':'#077266',peach='#FFAE64',gold='#F9E973'
 let s=layer('sun',stars([[638,98,8,blue],[726,37,2],[674,183,2],[745,108,2],[1036,73,3],[943,25,2],[1148,60,8],[1102,177,2,red],[1167,154,2]],dots)+C(819,145,98,red)+P('#FF794A','M721 145H917A98 98 0 0 1 721 145Z')+R(680,141,91,5,sky,3)+R(706,151,115,3,sky,2)+R(871,90,64,3,sky,2)+C(1090,109,18,blue)+C(1082,103,16,sky))
 s+=layer('valley',P(pale,'M0 371Q109 347 236 361T453 346Q559 341 609 312L660 247L707 276L751 197L772 189L794 222L1002 292L1116 217L1149 233L1200 170V440H0Z')+P(sea,'M200 406Q508 325 579 339L649 312L681 269L716 297L739 246L812 318L1115 295L1163 236L1200 222V440H0Z')+P(mid,'M0 396Q409 414 612 323L680 313L723 290L754 282L1063 276L1103 260L1126 261L1173 220L1200 202V440H0Z'))
 // Domed greenhouse and its interior garden.
 const leaf=(x,y,v,k,a,b)=>M(x,y,G('rotate('+v+')',P(a,'M0 0C-34 -28 -21 -74 0 -99Q15 -88 18 -69L9 -63L19 -65Q23 -53 20 -41L6 -34L20 -36Q19 -14 0 0Z')+P(b,'M0 0Q-5 -54 0 -99C-21 -74 -33 -28 0 0Z')),k)
 const fan=(x,y,k,v,a,b)=>M(x,y,G('rotate('+v+')',[-67,-36,-5,25,62].map((r,i)=>leaf(0,0,r,[.55,.76,1,.84,.57][i],a,b)).join('')),k)
 let g=P(glass,'M750 271A162 162 0 0 1 1074 271Z')+P(pale,'M750 271A162 162 0 0 1 912 109C867 123 842 190 847 271Z')
 g+=fan(854,261,1.15,10,jade,mint)+fan(960,282,1.45,3,canopy,jade)+fan(913,264,.7,0,deep,canopy)+fan(1005,267,.74,-9,mint,jade)
 g+=P(deep,'M753 271Q775 253 798 257T855 240Q906 221 928 244T983 236Q1022 216 1070 271Z')
 const bloom=(x,y,v,k)=>M(x,y,G('rotate('+v+')',L(n,4,'M0 0Q3 37 -9 63')+P(red,'M-23 -2Q-8 -3 -5 -12L-17 -23L-6 -23L-13 -38L4 -28L8 -41L18 -20L31 -20Q24 -2 0 4Z')+P(peach,'M-23 -2Q2 -6 21 -20H31Q11 7 -23 -2Z')+P(gold,'M-9 0L42 -7L2 4Z')),k)
 g+=bloom(865,199,-19,.98)+bloom(984,216,15,.75)+bloom(819,233,-8,.55)
 g+=fan(806,279,.59,0,canopy,jade)+fan(886,283,.7,0,jade,mint)+fan(949,281,.63,-8,deep,canopy)+fan(1010,272,.45,10,jade,mint)
 s+=layer('biosphere',g)
 s+=layer('glass',P(lit,'M760 230Q781 143 880 118Q808 152 788 230ZM828 262Q828 158 900 117Q863 147 860 262Z',.28)+L(deep,4,'M822 271A90 162 0 0 1 1002 271M912 109V271M766 202Q912 185 1058 202M793 161Q912 145 1031 161')+L(n,7,'M750 271A162 162 0 0 1 1074 271')+P(lit,'M768 210Q794 147 861 127Q813 146 787 208Z')+L(n,3,'M914 110V72M921 108V91')+C(914,71,5,red)+R(900,103,25,9,n,4))
 let b=R(749,269,326,31,deep)+R(738,265,348,9,n,3)+R(751,275,111,17,sea)
 for(let x=763;x<1066;x+=21)b+=R(x,279,12,8,x%3===0?lit:mint)
 b+=R(897,247,56,48,n,5)+R(902,252,31,42,lit)+R(916,266,16,31,deep)+R(922,267,3,27,mint)+R(898,255,52,5,red)
 s+=layer('habitat',b)
 s+=layer('lake',P(deep,'M0 374L123 387L294 390L446 381L589 356L710 317L766 289L1081 289L1200 239V440H0Z')+P(sea,'M0 388L451 389L720 324H1095L1200 335V440H0Z')+P(mint,'M548 385L754 334H946L852 344H1012L911 350H748L692 361H901Z')+P(pale,'M259 440L683 375L773 374L692 392L879 382L598 424L617 440Z')+P(red,'M782 333H828L791 338H747ZM685 352H796L749 357H688ZM696 373H753L731 376H709Z')+P(mid,'M552 440L889 383L838 402L1200 350V440Z')+P(deep,'M677 412L1029 336L989 331H918L1034 312L1011 305L1200 266V440H867L884 419L754 434L920 391Z'))
 s+=layer('shore',P(n,'M0 364Q169 374 230 414Q344 414 410 440H0ZM629 440Q772 415 930 403L958 389L1004 386L969 374L1096 338L1082 324L1200 296V440Z')+fan(1165,351,1.14,3,n,deep)+fan(1095,373,.68,0,n,deep)+fan(1027,410,.78,-8,n,deep)+fan(41,408,.7,-3,n,deep)+fan(112,408,.67,0,n,deep)+fan(171,422,.48,6,n,deep))
 return s
}
function ring({d,n,w,red,blue,lit,sky,dots}){
 const ice=d?'#9AB8E6':'#BDD4F8',navy=d?'#213760':'#2F4D83',foam=d?'#80E7EF':'#9ADFFF',cobalt=d?'#396BD2':'#486DCD',haze=d?'#315380':'#75A7E6',orange='#FFA260'
 let s=layer('skyline',stars([[655,45,2],[716,75,8],[878,30,2],[624,121,2],[810,91,2],[1038,26,6,red],[1167,214,3,blue],[1174,54,2],[657,172,2],[1069,262,6],[771,291,2],[627,273,6,blue],[965,292,2]],dots)+C(697,242,53,red)+P('#FF8B50','M644 242H750A53 53 0 0 1 644 242Z')+R(605,238,99,4,sky,2)+R(622,245,54,2,sky,1))
 s+=layer('planet',P(foam,'M0 413C428 392 689 259 1200 315V440H0Z')+P(cobalt,'M0 420C408 407 706 266 1200 323V440H0Z')+P(navy,'M0 430C428 405 701 279 1200 332V440H0Z')+P(haze,'M304 408Q475 368 626 357L554 375L677 364L760 345L809 350L764 355L739 374L655 379L613 399L409 432L548 396L347 417ZM971 335L1200 353V440H1054L1082 424L1029 413L1011 424L982 413L942 419L881 389L951 374L917 371L958 359L891 347Z')+P(ice,'M183 436Q679 340 810 342Q497 376 183 436ZM856 350Q970 325 1189 354Q999 343 856 350ZM450 440L667 402L692 406L587 433L620 416ZM999 362Q1102 345 1200 383L1125 369Z')+P(n,'M783 440Q864 415 906 424L944 414L973 423L1015 425L1059 440ZM205 440Q341 414 531 389L525 398L452 415L328 440Z'))
 const wheel=(r,f,b,dash='')=>'<circle r="'+r+'" fill="none" stroke="'+f+'" stroke-width="'+b+'"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>'
 const face=(x,y,b)=>M(x,y,G('rotate(-27) scale(1 .60)',b))
 const around=(v,k,fn)=>Array.from({length:k},(_,i)=>G('rotate('+num(v+360*i/k)+')',fn(i))).join('')
 let back=wheel(163,n,49)+wheel(163,navy,29)+wheel(163,blue,6,'10 5 10 5 10 28')+around(0,8,()=>R(0,-11,159,22,n))+C(0,0,47,n)
 let front=wheel(161,n,48)+wheel(161,ice,37)+wheel(161,lit,26)+wheel(162,navy,7,'6.4 4.2')+wheel(142,navy,5)+wheel(181,w,4)+around(0,8,(i)=>R(145,-14,31,28,i%2?navy:red,3)+R(147,-11,27,6,i%2?ice:orange)+R(27,-9,127,18,n)+R(31,-7,122,12,lit)+R(51,-4,40,6,navy)+R(95,-4,8,6,red)+R(130,-10,10,20,ice))+wheel(87,navy,6)+wheel(87,lit,2)+C(0,0,46,n)+C(0,0,39,ice)+wheel(35,red,8)
 let wheelArt=face(946,184,back)+face(938,168,front)
 wheelArt+=M(938,168,G('rotate(-27)',R(-27,-51,54,51,n)+R(-24,-48,32,49,ice)+R(-22,-45,10,46,lit)+E(0,-51,27,16,n)+E(-1,-51,23,12,lit)+E(-1,-51,14,7,blue)+L(d?ice:n,3,'M0 -51V-108M9 -50V-87')+C(0,-108,5,red)))
 wheelArt+=M(950,196,G('rotate(-27)',P(n,'M-27 0Q0 21 27 0V22H19V45H-18V22H-27Z')+R(-15,13,12,23,ice)+R(-15,38,28,4,blue)+R(-9,45,19,12,n)+R(-5,47,5,8,lit)+L(blue,2,'M2 57V74')))
 s+=layer('wheel',M(68,1,wheelArt,.925))
 const panel=(x,y,v,k)=>M(x,y,G('rotate('+v+')',R(-44,-10,88,21,n,1)+R(-42,-8,84,17,cobalt)+L(ice,1,'M-41 0H41M-32 -8V8M-20 -8V8M20 -8V8M32 -8V8')+R(-8,-14,16,29,n)+R(-6,-11,7,24,lit)+C(0,-14,3,red)),k)
 s+=layer('satellites',panel(1118,266,-26,.78)+panel(792,111,-26,.48))
 s+=layer('shuttle',M(1110,174,G('rotate(-27)',P(red,'M-138 1L0 -4V3ZM-84 6L0 5V8Z')+P(n,'M-13 6V-6L-23 -21H-15L2 -8H26L47 1L23 7Z')+P(lit,'M-12 -4H30L42 1H-12Z')+P(red,'M-2 -4L13 -12L12 -3Z')+C(32,0,2,blue))))
 return s
}
function sturm({d,n,w,red,blue,lit,sky,dots}){
 const pale=d?'#4D364F':'#FFCC9B',back=d?'#9A4154':'#F68354',mid=d?'#59294D':'#BD4753',deep=d?'#281D41':'#552849',hot=d?'#FF7F4C':'#FF984D',gold='#FFE79E'
 let s=layer('skyline',stars([[677,88,9,red],[718,146,3],[825,61,3],[944,27,2],[616,264,3],[1107,167,8],[993,200,2],[1165,65,2],[773,237,2],[620,174,2],[865,261,8,blue]],dots))
 const meteor=(x,y,k,f)=>M(x,y,G('rotate(-27)',P(f,'M0 -3L158 0L0 3Z')+C(0,0,3,f)),k)
 s+=layer('shower',meteor(721,130,.72,blue)+meteor(648,205,.57,hot)+meteor(902,220,1.3,hot)+meteor(810,201,.64,back)+meteor(1107,131,.79,blue)+meteor(1120,66,.43,red)+meteor(773,67,.4,red)+meteor(1021,162,.3,red)+meteor(767,281,.33,blue))
 s+=layer('comet',M(874,145,G('rotate(-27)',P(red,'M-4 -37.5L315 0L-4 37.5A38 38 0 0 1 -4 -37.5Z')+P(hot,'M2 -26L215 0L2 26A26 26 0 0 1 2 -26Z')+P(gold,'M4 -16L121 0L4 16A16 16 0 0 1 4 -16Z')+C(-3,0,11,w)+P(red,'M55 -38L271 -21L92 -28ZM111 30L285 12L198 29ZM42 43L190 32L88 43Z')+C(27,52,4,red)+C(-19,-46,3,hot)+C(70,-52,3,hot)+P(w,'M68 4L241 1L110 0Z'))))
 s+=layer('canyon',P(pale,'M0 371L219 336L414 361L521 351L593 336L636 288L649 240L675 229L695 302L778 345L813 318L875 298L922 311L1013 248L1100 253L1200 188V440H0Z')+P(back,'M0 366L229 349L385 379L523 349L588 354L651 301L674 291L707 246L727 243L743 293L787 330L802 368L879 358L947 321L1069 303L1200 203V440H0Z')+P(mid,'M0 393L367 383L606 337L683 349L742 392L825 406L904 379L936 315L971 302L984 248L1047 247L1107 287L1200 239V440H0Z')+P(hot,'M727 243L743 293L794 343L752 329L740 315L749 365L729 341L735 338L720 319ZM984 248L1012 247L985 278L1002 276L987 322L913 372L952 323L956 287L978 268Z')+P(deep,'M0 382L194 388L222 379L403 372L556 355L627 321L664 321L671 338L686 342L691 364L727 381L758 376L763 390L835 408L945 407L1012 315L1174 162L1200 164V440H0Z')+P(hot,'M646 440L821 407L923 387L803 428L815 440ZM1107 233L1174 162L1130 226L1143 220L1059 284Z'))
 const traveler=R(-18,-35,15,28,n,2)+R(-16,-32,7,21,red,1)+P(n,'M-11 -7L-7 -33H9L16 -9L8 -8L13 16H5L0 -1L-5 16H-15L-11 13L-7 -5Z')+R(-6,-35,15,23,lit,4)+R(-8,-28,6,20,d?'#6087D0':'#7190BF',3)+P(red,'M-8 -31L7 -36L10 -31L-8 -26Z')+C(3,-44,11,n)+C(4,-45,10,lit)+P(n,'M4 -50H14Q18 -44 11 -39L4 -40Z')+L(n,2,'M-12 -37V-56')+C(-12,-57,2,red)
 s+=layer('traveler',M(1019,286,G('scale(-1.25 1.25)',traveler)))
 s+=layer('cliff',P(n,'M0 375L83 362L173 391L333 404L420 397L505 411L543 405L601 391L626 396L666 395L679 410L701 427L713 440H0ZM750 440L822 418L908 392L932 361L904 350L860 344L875 323L932 305L1047 304L1119 288L1150 259L1200 241V440Z')+P(mid,'M860 344L875 323L932 305H1041L953 314L933 325L961 325L918 338L889 333ZM932 361L971 373L936 374L904 417L834 440H750L844 409L908 392Z')+P(hot,'M875 323L932 305H992L928 311Z'))
 return s
}

function dunkelstern({d,n,w,red,blue,lit,sky,dots}){
 const lilac=d?'#A17CFA':'#9D74ED',purple=d?'#53388A':'#7046BA',mid=d?'#372457':'#4F338C',light=d?'#634490':'#C7B4F1',deep=d?'#181437':'#2C2056',sun='#FF915B',blush='#FFBB9A'
 let s=layer('corona',C(911,157,133,d?'#372038':'#FFE3C2')+C(911,157,121,sun)+C(911,157,116,red)+C(906,160,110,d?'#05091D':'#161330')+C(1008,98,8,lit)+sp(1008,98,32,lit)+stars([[638,151,9,lilac],[721,76,2],[659,275,2],[1088,33,3],[1105,177,7,red],[1168,132,3],[766,115,3],[1082,227,2],[789,47,5],[1179,46,8,blue],[814,249,2],[659,39,2]],dots))
 s+=layer('valley',P(light,'M0 351L171 367L296 359L327 353L444 357L592 332L648 284L672 291L729 240L761 277L790 276L839 316L887 291L974 281L1024 208L1048 229L1067 219L1138 288L1200 211V440H0Z')+P(purple,'M0 399L253 372L393 386L566 347L607 357L678 299L710 289L787 353L808 332L894 324L968 308L1048 229L1105 273L1200 185V440H0Z')+P(lilac,'M1048 229L1021 287L993 293L934 348L903 347L959 300L971 301ZM729 240L761 277L790 276L801 288L762 284L743 265L740 280L710 289Z')+P(mid,'M0 363L101 372L262 405L427 382L603 346L715 317L817 352L1016 349L1125 298L1200 246V440H0Z')+P(lilac,'M361 440L773 370L939 356H1101L948 440Z')+P(blush,'M578 440L848 379L835 373L919 356H975L861 373L907 379L725 440Z')+P(deep,'M0 385L158 402L313 398L420 377L549 374L630 341L688 328L782 362L410 440H0ZM735 440L831 409L945 400L857 389L1004 352L1061 311L1149 275L1200 276V440Z'))
 const rock=(x,y,k,v)=>M(x,y,G('rotate('+v+')',P(mid,'M-44 0L-27 -20L8 -22L38 -7L18 37L1 64L-18 29Z')+P(n,'M-44 0L-21 6L1 64L-18 29Z M-21 6L18 -2L1 64Z')+P(lilac,'M-44 0L-27 -20L8 -22L38 -7L-21 6Z')+P(light,'M-27 -20L8 -22L38 -7L13 -12L-9 -10Z')+P(purple,'M17 -1L37 -6L22 11L9 28Z')),k)
 s+=layer('islands',rock(704,178,1.02,13)+rock(761,161,.33,-14)+rock(659,219,.33,-6)+rock(1131,97,.7,-8)+rock(1082,83,.26,-21)+rock(1119,236,.93,-14)+rock(1080,281,.36,20)+rock(821,298,.38,-14)+rock(612,284,.28,-13))
 s+=layer('scout',M(958,210,G('rotate(-18)',P(red,'M-248 3L-32 -4V5ZM-182 13L-26 7V10Z')+P(lit,'M-35 -7L-44 -29H-36L-16 -12H11L25 -5L52 0L-4 9H-32Z')+P(n,'M-32 0H44L-2 9H-36Z')+P(blue,'M-2 -10H10L21 -4H-4Z')+P(lilac,'M-20 1H3L-40 23H-49Z')+R(-40,-5,7,13,red))))
 return s+layer('ridge',P(n,'M0 403L134 410L216 414L296 407L483 404L358 440H0ZM831 440L949 423L1044 398L1091 339L1200 293V440Z'))
}

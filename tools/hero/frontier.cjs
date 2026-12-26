// The family and slug determine the published ID and paths, independent of list order.
const {P,L,R,C,E,T,G,rep,stars,star,pines,fleck}=require('./brush.cjs')
const ring=(c,x,y,r,w=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>'
const tint=(alpha,s)=>'<g opacity="'+alpha+'">'+s+'</g>'
const white='#FFF9EF',ink='#101D33'
const family = (dir, en, de) => (...scene) => module.exports.push([dir, en, de, scene])
module.exports=[]

const habitat = family('habitat', 'Habitats', 'Lebensräume')
habitat('mantis','Butterfly meadow','Falterwiese',
 'A butterfly lifts from the tallest poppy, leaving a curl of pollen.',
 'Ein Falter steigt aus dem höchsten Mohnkelch auf. Blütenstaub zeichnet seine Bahn.',
 'lagoon','wings','lift',({d,h,a,m,w,b,r,n,v,dark})=>{
 if(dark)d="#589391"
 const bloom=(x,y,k,q)=>L(d,3,'M'+(x+q)+' 440Q'+(x-22)+' '+(y+52)+' '+x+' '+y)+
  T(x,y,P(v,'M-27 -25Q-5 -54 18 -24L0 0Z')+P(r,'M-41 -27Q-18 -35 -3 -12Q6 -37 36 -29Q26 4 0 0Q-26 5 -41 -27Z')+C(d,-1,-5,4),q/4,k)
 const wing=P(d,'M0 -8Q-15 -68 -73 -63Q-83 -29 -40 -5Q-69 7 -39 31Q-17 42 0 6Z')+
  P(b,'M-9 -16Q-23 -52 -65 -56Q-63 -32 -9 -16Z')+P(w,'M-12 -3L-48 -15L-35 -5Z')+C(r,-30,15,7)+C(white,-59,-39,3)
 return P(a,'M0 381Q353 345 590 360Q1028 409 1200 240V440H0Z')+
  P(m,'M0 390Q464 410 760 329Q985 274 1200 355V440H0Z')+
  P(h,'M0 426Q411 383 723 393Q958 405 1200 327V440H0Z')+
  L(h,2,'M659 412Q643 366 657 330M1020 412Q1026 300 1107 254M965 382Q959 307 936 288')+
  bloom(694,350,.43,8)+bloom(753,298,.92,-31)+bloom(826,269,1.3,40)+bloom(1098,315,.73,30)+
  P(d,'M0 433Q330 381 707 404L638 368Q718 388 744 402L713 354Q757 370 776 415Q874 418 926 363L899 407Q1113 385 1200 341V440H0Z')+
  L(n,1.5,'M837 224C917 232 825 134 892 155','1 9')+
  stars(n,[703,205,5],[925,233,2],[1032,101,6,b])+
  G('wings',T(941,151,wing+'<g transform="scale(-1 1)">'+wing+'</g>'+E(d,0,2,4,22)+L(d,2,'M0 -12Q0 -32 -13 -39M0 -12Q0 -29 14 -35'),29,1.16))
})
habitat('bear','Edge of the floe','Eisschollenkante',
 'A polar bear looks down where a crack opens onto the reflecting sea.',
 'Ein Eisbär blickt durch einen Spalt im Eis auf das glitzernde Meer.',
 'cobalt','glints','wash',({d,h,a,m,w,b,r,n,u})=>
 C(r,969,199,123)+stars(n,[699,107,6,b],[1033,59,2],[1102,147,3])+
 P(a,'M0 365L422 357L595 319L784 285L828 297L1200 255V440H0Z')+
 P(m,'M0 368L622 334L787 294L818 317L1008 302L1119 234L1200 185V440H0Z')+
 P(h,'M0 376L843 318L1200 327V440H0Z')+
 G('glints',fleck(r,927,344,86)+fleck(w,945,356,135)+fleck(u,882,378,214)+fleck(w,800,400,153))+
 P(a,'M0 380L783 308L777 361L602 398L626 440H0Z M996 293H1200V440H712L1017 375L980 353Z')+
 P(w,'M0 355L523 335L711 285L783 308L555 364L623 390L0 423ZM1200 270L1066 276L993 293L1111 309L987 332L1200 348Z')+
 P(b,'M758 315L783 308L777 361L751 367Z M989 335L1034 361L994 356Z')+
 P(d,'M1003 288L1092 289L1200 296V302Z')+
 P('#F6FBFF','M1128 233Q1141 220 1132 215Q1130 178 1078 174Q1044 174 1022 187L974 208L948 239L954 248L971 239L982 241L1007 231L999 282L988 291H1018L1039 238L1080 237L1094 286L1085 293H1111L1117 259Z')+
 C(white,983,206,7)+C(d,967,226,2.4)+C(d,950,245,4)+
 P('#B4CBE5','M1043 227L1081 226L1089 243L1069 239L1057 273L1036 273L1043 264Z M1129 214L1130 260L1150 289H1125L1114 266Z'))
habitat('jelly','Tidal lanterns','Gezeitenlichter',
 'Two jellyfish rise through a shaft of light between fronds of kelp.',
 'Zwei Quallen steigen im Licht zwischen langen Tangblättern auf.',
 'iris','drift','drift',({d,h,a,m,w,b,r,v})=>{
 const bell=(x,y,z)=>T(x,y,rep(5,i=>T(i*16-32,0,L(i%2?v:w,2.5,'M0 1C-35 45 21 75 -12 '+(102+i%3*17))))+
   P(r,'M-65 0C-66 -99 61 -92 65 0Q50 9 44 0Q34 16 24 0Q10 19 0 1Q-11 19 -23 0Q-36 17 -46 0Q-51 9 -65 0Z')+
   P(v,'M-58 -9Q-41 -72 0 -60Q-38 -53 -41 -14Z')+L(white,3,'M-20 -50Q9 -69 36 -44')+
   C(white,41,-35,2.8),11,z)
 return P(a,'M0 389C693 405 635 188 856 118Q1060 38 1200 96V440H0Z')+
 P(m,'M0 398C758 413 610 92 1200 98V440H0Z')+
 P(h,'M414 440Q798 260 824 177L682 440Z M1200 105Q1122 239 937 440H1200Z')+
 tint(.37,P(w,'M928 113L986 104L680 440H550Z M1012 100L1029 100L810 407Z M1049 98L1064 100L976 236Z'))+
 L(w,3,'M910 107Q1018 82 1122 91M877 117L860 123')+
 P(d,'M0 427Q611 430 710 373L667 440H0Z M1200 153Q1132 257 1187 328Q1163 310 1146 224Q1107 285 1166 360Q1113 318 1092 315Q1142 382 1126 409L1064 360L1079 399L897 440H1200Z')+
 G('drift',bell(977,215,.99)+bell(793,318,.46))+
 stars(w,[1099,217,5],[860,221,2],[837,286,4,b],[921,372,5,b],[1000,347,2],[1080,171,2])
})
habitat('deer','The forest clearing','Auf der Lichtung',
 'A stag pauses in a gap in the pines. Its antlers cross the low sun.',
 'In einer Lücke zwischen Tannen hält ein Hirsch inne. Sein Geweih ragt in die Abendsonne.',
 'clay','motes','wink',({a,m,h,d,w,b,r,n})=>
 C(r,1011,183,102)+
 P(a,'M0 376L382 351L585 322L740 252L882 283L1200 176V440H0Z')+
 pines(m,[703,321,123],[752,329,197],[798,314,135],[830,328,112],[1102,320,119],[1143,318,194])+
 P(m,'M0 410Q499 325 792 305Q1016 339 1200 238V440H0Z')+
 P(h,'M0 380Q443 337 825 357Q987 357 1200 275V440H0Z')+
 pines(d,[653,377,128],[685,371,180],[1167,313,189],[1196,312,252])+
 P(d,'M0 412Q591 399 745 354Q864 331 988 344L1126 290L1200 284V440H0Z')+
 P(d,'M870 347L884 298L874 269L862 251L882 260Q898 249 944 256Q964 255 978 207L961 193L986 198L1002 196L1029 211L1024 219L997 216Q995 252 970 276L989 344H982L957 288L947 346H939L943 286H906L915 345H909L894 292L878 347Z')+
 L(d,4,'M992 200Q977 187 968 148M983 186L956 175L945 147M976 172L960 153M995 199L1007 174L1004 141M1008 172L1028 147L1027 134M1019 156L1017 138')+C(w,1004,205,2)+
 G('motes',stars(n,[817,177,6,b],[872,144,2],[795,87,1.5],[743,100,2],[1092,69,4])))
habitat('manta','Midnight dive','Nachttauchgang',
 'A ray descends through a red reflection. A school of fish splits around the tips of its wings.',
 'Ein Rochen taucht unter dem roten Spiegel der Sonne ab. Ein Fischschwarm teilt sich an seinen Flügelspitzen.',
 'fjord','shoal','glide',({h,d,w,b,r,v,m,u,a,dark})=>{
 const foam=dark?'#4CA0A3':a
 const fish=(x,y,k,q)=>T(x,y,P(w,'M0 0Q-10 -8 -20 0L-26 -5V5L-20 0Q-10 8 0 0'),q,k)
 return C(r,808,163,74)+P(a,'M0 377Q392 413 665 217Q852 78 1200 234V440H0Z')+
 P(foam,'M0 388Q493 406 692 211Q855 116 1200 254V440H0Z')+
 P(m,'M0 398Q429 445 764 193Q945 183 1200 274V440H0Z')+
 P(h,'M350 440Q642 369 734 352Q946 303 1200 436V440Z')+
 P(v,'M747 173L817 157L880 155H921L820 165L852 169L773 183L790 174Z')+
 L(w,2.5,'M974 166Q1090 185 1165 221M754 185L778 179')+
 P(u,'M821 186L893 176L1105 417Z M904 173L930 178L1004 268Z')+
 G('shoal',fish(735,292,.9,136)+fish(696,301,.72,155)+fish(779,303,.57,132)+fish(748,323,.7,131)+fish(1121,332,.8,-43)+fish(1159,339,.48,-57)+fish(1153,303,.63,-31))+
 T(919,297,L(d,3,'M-7 -26Q23 -65 86 -71T213 -150')+
 P(d,'M-165 -78Q-58 -31 -7 -36Q49 -25 157 -60Q121 1 32 19L27 36L9 51L14 32H-12L-7 54L-30 38L-37 13Q-120 -11 -165 -78Z')+
 P(b,'M-154 -71Q-93 -43 -47 -36L-98 -39Z M148 -56L81 -18L45 -22Z')+
 P(w,'M-89 -28L-48 -20L-18 7L-46 -7Z M42 5L61 -16L94 -21Z')+
 C(w,-35,17,2)+C(w,29,21,2)+C(w,-17,-14,2),18)+
 P(d,'M0 419Q430 446 711 388L806 440H0Z M1070 440L1200 355V440Z')
})
habitat('owl','Nest in the boughs','Nachtwache',
 'A little owl looks out from the fork of a pine. The branch cuts across the moon.',
 'Eine Eule blickt aus einer Astgabel. Ihr Sitzast schneidet die Mondscheibe.',
 'iris','stars','wink',({a,m,h,d,w,n,b,r,p})=>
 C(r,944,205,126)+C(p,889,154,85)+tint(.56,C(a,924,199,79))+G('stars',stars(n,[699,178,5,b],[784,72,2],[964,112,5,b],[1011,109,2]))+
 P(a,'M0 371Q424 413 737 316L887 323L1200 245V440H0Z')+
 pines(m,[635,381,108],[688,371,150],[729,360,122],[792,362,82],[1049,346,107],[1105,350,143])+
 P(m,'M0 377Q447 452 759 333Q1047 372 1200 302V440H0Z')+
 P(d,'M1200 0L1140 0L1149 61L1025 34L1152 84L1140 171L1072 217L1093 126L1056 225L969 257L843 251L755 204L826 254L737 246L854 273L960 276L1072 253L1140 215L1121 366L1076 440H1200Z M0 427L361 406L806 440H0Z')+
 T(925,256,P(d,'M-27 4Q-62 -29 -46 -78L-56 -119L-28 -103Q0 -112 28 -103L56 -119L46 -78Q62 -29 27 4Z')+
 P(h,'M-42 -61Q-32 1 4 -8L38 -61Z')+[-21,21].map(x=>C(w,x,-73,19)+C(ink,x,-73,11)+C(white,x+3,-76,3)).join('')+
 P(r,'M-7 -61H7L0 -47Z')+L(w,3,'M-14 -34L-7 -29L0 -34M2 -22L9 -16L16 -22')))
habitat('turtle','Reef passage','Riffpassage',
 'Sunbeams pick out the shell of a sea turtle swimming between corals.',
 'Sonnenstrahlen treffen auf den Panzer einer Meeresschildkröte zwischen Korallen.',
 'lagoon','air','lift',({d,m,a,w,b,r,h,dark})=>{
 const shell=dark?'#528C88':h
 const coral=(x,y,k)=>T(x,y,L(r,9,'M0 0Q-12 -54 5 -87M-3 -33Q30 -46 34 -76M24 -54L20 -71M0 -63L-24 -74L-27 -104M-26 -80L-44 -95'),0,k)
 return P(a,'M0 391C518 394 723 349 915 166Q1050 31 1200 68V440H0Z')+
 P(m,'M0 413C559 398 766 339 932 184Q1080 46 1200 85V440H0Z')+
 tint(.43,P(w,'M955 163L982 145L1040 399L946 393Z M985 145L1035 114L1152 394Z M897 215L927 189L849 417Z'))+
 L(w,3,'M960 139L1054 95M1078 96L1118 85')+
 T(922,264,P(d,'M-59 -4Q-91 -20 -99 -8L-86 7L-113 30L-71 29L-49 14L21 23Q63 106 88 60L52 14Q117 25 106 -4Q100 -21 61 -11Q49 -74 9 -67L16 -36Z')+
 E(shell,-2,-7,69,42)+L(w,2.4,'M-71 -7Q-52 -59 5 -48Q53 -48 66 -10M-44 -8L-16 -32L19 -27L42 -5L22 18L-21 17ZM-16 -32L-23 -45M42 -5L64 -11M-44 -8L-66 -12')+
 P(b,'M26 26Q54 64 79 60L57 47Z')+C(white,91,-6,3),-21)+
 G('air',ring(w,1037,187,6)+ring(w,1047,165,3)+C(w,1024,180,2))+
 P(h,'M0 410Q406 430 660 371L930 440H0Z')+coral(1129,411,1.3)+coral(740,420,.74)+
 P(d,'M0 432L496 407L790 440H0Z M900 440L1011 395L1066 417L1150 355L1200 328V440Z')
})
habitat('hare','First tracks','Erste Spuren',
 'Two rows of tracks break off at a drift. A mountain hare jumps over the blue shadow.',
 'Am Schneewall reißen zwei Spuren ab. Ein Schneehase springt über den blauen Schatten.',
 'cobalt','frost','drift',({d,a,h,w,u,b,r,n,m})=>
 C(r,909,178,129)+stars(n,[774,86,6,b],[1152,131,2])+
 P(a,'M0 383L444 342L611 315L665 245L699 264L755 212L824 291L955 270L1184 175L1200 181V440H0Z')+
 P(m,'M0 411Q379 407 750 296Q1063 323 1200 181V440H0Z')+
 P(w,'M0 364Q297 421 634 314Q723 287 806 288L730 386Q1091 259 1200 284V440H0Z')+
 P(u,'M0 387Q379 468 806 288Q784 338 693 371Q829 314 979 321L504 440H0Z')+
 P(white,'M822 229Q821 208 835 205Q889 178 956 190Q937 172 924 129Q943 134 974 174Q973 146 955 112Q992 138 995 174Q1014 185 1021 208L1009 214L977 210L955 221L1004 239L1006 249L914 237L864 243L790 268L770 263L835 231Z')+
 C(white,825,201,14)+C(d,1002,195,3)+C(d,1020,207,3)+
 P('#9EBAD8','M859 208Q880 210 869 227L805 256L852 229Z M984 177L971 143L987 168Z')+
 G('frost',stars(b,[817,268,3],[823,279,2],[837,254,1.5],[794,246,3]))+
 P(h,'M1200 359Q1058 338 865 440H1200Z')+
 [[746,302],[680,331],[574,368],[436,407]].map(([x,y],i)=>E(h,x,y,10+4*i,2+i)+E(h,x+15,y+9+i,9+4*i,2+i)).join(''))
habitat('cave','Twilight flight','Flug in der Dämmerung',
 'A stream leads to a limestone arch where a flock of bats emerges against the sunset.',
 'Ein Bach führt zu einem Kalksteinbogen. Vor der Abendsonne schwärmen Fledermäuse aus.',
 'cobalt','flight','glide',({d,a,m,w,b,r,n,h})=>{
 const bat=(x,y,k,q)=>T(x,y,P(x>994?n:d,'M0 -7L6 -16L5 -6Q24 -22 55 -27Q37 -9 36 4Q22 -1 17 10Q7 6 0 17Q-5 5 -19 11Q-24 0 -35 5Q-39 -11 -56 -22Q-22 -19 -5 -5L-6 -15Z'),q,k)
 return C(r,897,234,103)+
 P(a,'M0 387L556 373L781 257L886 315L1044 222L1200 271V440H0Z')+
 P(m,'M0 406L669 346L834 307L994 323L1200 254V440H0Z')+
 P(w,'M782 440L973 369L882 349L938 324H984L920 347L1081 372L984 440Z')+
 P(h,'M585 385L691 234L715 116L925 27L1200 19V440H978L1080 363L1131 208L1062 116L937 82L775 154L749 262L832 353Z')+
 P(d,'M0 427L600 371L678 241L685 142L735 86L998 0H1200V440H1067L1154 311L1170 212L1103 95L1031 68L1009 124L986 59L884 63L834 104L814 161L793 121L718 203L772 355L863 378L669 440H0Z')+
 G('flight',bat(910,214,.9,11)+bat(823,260,.48,-12)+bat(1005,173,.34,31)+bat(1060,195,.21,-3))+
 fleck(b,946,382,89)+fleck(a,839,411,110)+star(n,650,211,4)
})
habitat('hummingbird','First sip','Erster Schluck',
 'A hummingbird reaches the narrow throat of a scarlet flower above a bank of leaves.',
 'Ein Kolibri erreicht über dem Blätterdach den schmalen Kelch einer scharlachroten Blüte.',
 'fjord','wing','sway',({d,h,a,m,w,b,r,n,v,dark})=>
 (dark?C('#254758',873,198,150):'')+
 P(a,'M0 396Q634 283 844 356Q1005 402 1200 209V440H0Z')+
 P(m,'M0 414Q529 309 821 390Q1058 415 1200 308V440H0Z')+
 P(h,'M0 432Q525 367 1107 394Q988 365 964 294Q1056 290 1121 378Q1088 262 1200 177V440H0Z')+
 L(d,5,'M1181 440Q1117 254 1067 240')+
 P(r,'M1086 264L1021 241L995 276Q977 227 996 211L1009 175L1050 228Z')+
 P(v,'M1009 175L1031 191L1026 206L1050 228L1015 214Z')+
 P(d,'M936 205L1010 229L935 214Q916 242 896 244L809 286L741 310L843 255Q807 226 816 192L883 200Q911 173 936 205Z')+
 P(b,'M894 231L922 220Q888 286 786 327L817 296Z')+
 G('wing',P(d,'M884 211Q803 212 778 101L841 148L800 62Q863 104 884 211Z')+
 P(b,'M875 197L809 82L853 139Z')+P(w,'M845 174L797 126L843 189Z'))+
 C(white,919,204,3)+P(r,'M912 228L925 219L901 249L881 251Z')+
 stars(n,[715,227,5,b],[1081,131,3],[1063,150,1.6])+
 P(d,'M0 440L358 390L781 440H0Z M958 440Q1030 381 1135 407Q1118 368 1045 355Q1172 307 1181 416L1200 343V440Z'))
const district = family('district', 'Districts', 'Viertel')
district('loft','Last laundry','Die letzte Wäsche',
 'A red shirt moves on a line between two rooftop terraces. The sunset catches the chimney pots.',
 'Zwischen zwei Dachterrassen bewegt sich ein rotes Hemd. Die Kamine fangen die Abendsonne ein.',
 'clay','linen','hang',({d,a,h,m,b,r,n,w,v})=>
 C(r,1040,218,101)+stars(n,[719,181,4,b],[838,77,5,b],[1082,69,2])+
 P(a,'M0 380L529 369L619 329H697V304H758V337H823V277H909V293L941 267L972 285L1044 265L1200 303V440H0Z')+
 P(m,'M0 400L537 367L655 355L737 369V309H843L926 342H953V302H978L1083 242L1200 307V440H0Z')+
 R(h,597,296,138,121)+R(h,1029,289,171,126)+R(h,1072,193,35,102)+R(h,1067,185,46,13)+R(h,1116,218,22,82)+R(v,1072,198,7,92)+
 P(d,'M0 426L597 349L751 322V440H0Z M1028 289L1200 317V440H995Z')+
 L(d,5,'M689 315V151M1144 315V136')+L(n,1.9,'M689 158Q917 217 1144 143')+
 G('linen',P(r,'M807 179L835 182Q849 197 865 182L892 183L904 209L885 218L878 210L875 264L816 261L819 209L797 214L791 193Z')+
 P(v,'M820 198L817 255L839 259Z'))+
 L(n,3,'M820 177V185M880 178V186')+
 L(d,4,'M715 374V296H591M1025 290H1200M712 324H609M1132 292L1132 260H1200')+
 rep(4,i=>R(w,782+i*36,344,12,22))+R(b,1035,318,5,45))
district('carousel','Harbour lights','Lichter am Hafen',
 'The last gondola of the Ferris wheel crosses the sun. Its lights dance in the harbour.',
 'Die letzte Gondel zieht vor der Sonne vorbei. Im Hafenbecken tanzen die Lichter des Riesenrads.',
 'cobalt','glints','wash',({d,a,m,h,n,w,b,r,v,dark})=>{
 const girder=dark?w:d
 const basket=q=>T(906,193,T(0,-124,L(d,2,'M0 -3V6')+R(r,-10,5,20,13,4)+R(girder,-11,4,22,3),-q),q)
 return C(r,1015,168,91)+stars(n,[720,142,6,b],[660,206,2],[749,74,1.7])+
 P(a,'M0 344H644V323H686V302H740L821 337L955 292H1017L1101 229L1200 282V440H0Z')+
 P(m,'M0 354H594V307H656V323H814L1040 314L1119 253L1200 235V440H0Z')+
 P(h,'M0 370L626 355L791 363L1200 355V440H0Z')+
 ring(girder,906,193,124,3)+ring(girder,906,193,111)+
 rep(16,i=>T(906,193,L(girder,1.2,'M0 -124V0L44 -108'),22.5*i))+
 L(girder,8,'M852 342L906 193L960 342')+C(b,906,193,13)+C(white,906,193,6)+rep(16,i=>basket(i*22.5))+
 P(d,'M650 337H1200V366H1039V349H650Z')+
 rep(9,i=>R(d,666+i*47,349,7,23))+
 L(w,1.4,'M651 336H1088')+
 G('glints',fleck(v,865,377,57)+fleck(b,922,387,76)+fleck(w,862,399,113)+fleck(r,966,384,52)+fleck(v,924,420,173))+
 P(d,'M0 390L549 366L646 393L584 399L803 440H0Z M1200 413L1023 440H1200Z')
})
district('market','Saturday stalls','Samstagsmarkt',
 'Striped awnings follow a sloping lane down to a fountain in a sunlit square.',
 'Gestreifte Markisen folgen der schrägen Gasse bis zu einem Brunnen auf dem sonnigen Platz.',
 'lagoon','spray','pulse',({a,m,h,d,w,b,r,v,n})=>{
 const stall=(x,y,k)=>T(x,y,L(d,6,'M20 3V166M163 3V166')+
   rep(8,i=>T(i*23,0,P(i%2?white:r,'M13 0H36L23 43Q11 59 0 43Z')))+
   R(h,3,121,172,46)+R(d,0,115,180,12)+rep(9,i=>C(i%3?v:r,20+17*i,108,8))+
   P(w,'M29 64H128L29 78Z'),0,k)
 return C(r,822,241,88)+stars(n,[698,175,4,b],[963,133,2])+
  P(a,'M0 379L450 376L577 339L689 234L786 274V332L890 314V269L1100 177V440H0Z')+
  P(m,'M620 440L885 286L903 252L975 220L991 248V169L1090 136V440Z')+
  P(w,'M240 440L777 306H941L1200 440Z')+
  P(h,'M0 401L558 374L745 310L813 337L542 440H0Z M883 313L1019 309V180L1200 53V440H1155Z')+
  R(h,837,306,9,24)+P(d,'M817 304H867Q843 332 817 304Z')+
  G('spray',L(b,2,'M842 307Q821 261 817 296M842 307Q844 258 861 296M841 287V271'))+
  stall(626,288,.44)+stall(907,234,.64)+stall(995,157,1.44)+
  P(d,'M0 416L523 388L567 402L350 440H0Z M1200 396L798 440H1200Z')+
  P(a,'M777 332H864L766 360Z')
})
district('stairs','Across the wall','Quer über die Fassade',
 'Long shadows follow the zigzag of a fire escape across a sunlit brick wall.',
 'Die Feuertreppe wirft ihren Zickzackschatten über die sonnenbeschienene Fassade.',
 'steel','glint','wink',({a,m,d,w,n,b,r,v,dark})=>{
 const flight=(x,y)=>T(x,y,rep(9,i=>R(d,12*i,10*i,18,4))+L(d,5,'M0 0L108 90')+
  L(d,2,'M0 0V-25L108 65V90M37 30V6M73 61V36'))
 const shade=dark?'#634054':'#BE5048'
 return stars(n,[759,96,7,b],[671,254,2],[818,203,2])+
  P(a,'M0 391L552 349L640 355V302H698V338H830V440H0Z')+
  P(m,'M0 427L602 386V332H772V293H989V440H0Z')+
  P(v,'M883 59L1200 10V440H883Z')+P(r,'M883 59L946 49V440H883Z')+
  rep(4,i=>R(shade,1067,58+i*108,84,65)+R(d,1075,58+i*108,76,58)+R(w,1075,58+i*108,7,52)+R(b,1094,60+i*108,3,56))+
  P(shade,'M895 95L1059 135L961 230L1072 313L941 440H909L1034 313L922 230L1018 138Z')+
  flight(901,74)+T(2009,0,'<g transform="scale(-1 1)">'+flight(1000,164)+'</g>')+flight(901,254)+
  rep(4,i=>R(d,876,74+i*90,165,7)+L(d,2,'M1039 '+(74+i*90)+'v-26h-49v26'))+
  G('glint',star(white,1006,139,8))+
  P(d,'M0 431L687 399L791 401L921 369L1098 402L1200 376V440H0Z')
})
district('clocktower','The evening bell','Abendläuten',
 'A bell hangs in a vaulted tower, framed by the setting sun above tiled roofs.',
 'Die Abendsonne steht im Gewölbe eines Glockenturms über den Dächern der Stadt.',
 'iris','bell','hang',({d,a,h,m,w,r,b,n})=>
 C(r,913,224,117)+stars(n,[685,206,2],[816,110,5,b],[1081,124,4,b])+
 P(a,'M0 367L590 348L704 265L803 319L837 299L946 297L1139 244L1200 250V440H0Z')+
 P(m,'M0 382L613 340L694 302L787 356L1001 306L1146 291L1200 318V440H0Z')+
 P(h,'M838 371V256H1056V371Z')+
 P(d,'M860 350V115H1034V335H997V186A50 50 0 0 0 897 186V356Z M827 117L947 37L1064 117Z')+
 P(h,'M947 37L1064 117H995Z M860 116H873V332H860Z')+
 L(n,3,'M947 53V19')+C(b,947,19,5)+L(d,5,'M947 126V158')+
 G('bell',P(d,'M917 215Q928 208 926 182Q947 141 968 182Q966 208 977 215Z')+C(d,947,219,6)+L(w,2,'M934 197V186L940 179'))+
 P(d,'M0 409L681 371L744 305L848 347L912 335L1070 305L1164 248L1200 278V440H0Z')+
 rep(3,i=>R(w,911+33*i,279,11,34,5))+R(b,1113,332,13,27))
district('pier','End of the pier','Am Ende des Stegs',
 'Long blue shadows divide the boards of a pier. A small pavilion frames the sunset.',
 'Blaue Schatten teilen das Holz eines Stegs. Das kleine Dach am Ende rahmt den Sonnenuntergang ein.',
 'cobalt','light','wash',({d,h,a,m,b,r,v,w,n})=>
 C(r,944,245,88)+stars(n,[764,168,4,b],[1068,88,5,b],[1090,116,2])+
 P(a,'M0 330Q411 322 696 293L780 280L846 299H1040L1116 268L1200 274V440H0Z')+
 P(m,'M0 350Q404 349 686 317L848 293H1200V440H0Z')+
 P(w,'M665 325L932 300L980 307L936 322L1113 372L1033 379L1200 424V440H986L992 416L844 363Z')+
 G('light',fleck(r,959,317,42)+fleck(v,1037,370,102)+fleck(v,1101,395,93)+fleck(w,1160,337,102))+
 L(d,9,'M886 227V337M1011 228V339M840 297H1045')+
 P(d,'M840 230L946 178L1048 230Z M372 440L885 296H958L827 440Z')+
 P(h,'M945 178L1048 230H981Z M411 440L887 302H954L777 440Z')+
 P(b,'M372 440L885 296H902L419 440Z')+
 L(d,4,'M855 311H942M809 325H924M746 345H899M660 369H868M542 403H832')+
 L(d,6,'M365 438V370M569 394V334M716 353V306M804 328V291M848 315V280M850 283L365 370')+
 P(d,'M0 370L278 376L343 400L435 440H0Z'))
district('waterwheel','Below the mill','Unterhalb der Mühle',
 'A sluice directs water onto the paddles of a wooden wheel. Foam follows the stream out of the picture.',
 'Eine Rinne lenkt Wasser auf die Schaufeln des Mühlrads. Dem Lauf des Baches folgt eine Schaumspur.',
 'lagoon','spray','wink',({a,w,h,d,m,r,n,b,u,dark})=>{
 const wood=dark?'#CDA48C':d
 return C(r,772,221,81)+stars(n,[670,244,4,b],[705,114,4,b],[820,75,2])+
 P(a,'M0 356L576 344L765 246L862 305L1047 217L1200 197V440H0Z')+
 P(m,'M0 372Q532 324 672 339L896 303L1200 224V440H0Z')+
 P(h,'M0 386Q513 325 742 352L988 327L1200 264V440H0Z')+
 P(u,'M322 440Q371 410 670 389T870 320H939Q1073 388 836 400Q705 414 677 440Z')+
 P(w,'M572 440Q629 395 846 390L912 368Q890 367 751 369L882 353L896 320H954Q1026 379 849 399Q614 420 608 440Z')+
 P(d,'M1038 350V152L1131 79L1200 137V340Z')+P(r,'M1018 163L1131 65L1200 122V145L1131 90L1031 173Z')+
 R(w,1100,153,41,59)+L(d,4,'M1121 153V212M1100 181H1141')+P(h,'M478 365L633 272L665 218L749 223L768 355Z')+R(wood,718,235,169,10)+L(wood,6,'M769 238V357M854 239V348M803 242L766 285')+
 P(b,'M723 226H884Q932 238 943 350L894 346Q915 257 867 234H699Z')+
 ring(wood,983,277,80,8)+ring(wood,983,277,68,4)+rep(12,i=>T(983,277,L(wood,5,'M0 0V-85')+R(wood,-11,-87,23,9),i*30))+
 C(wood,983,277,14)+C(b,983,277,6)+
 G('spray',C(white,912,350,13)+C(w,932,353,7)+C(w,887,349,14)+stars(w,[872,336,3],[881,327,2],[928,322,3])+fleck(white,916,360,114))+
 P(d,'M0 411L435 381L598 403L336 440H0Z M841 440L1119 349L1200 326V440Z')
})
district('hall','The colonnade','Die Arkaden',
 'Sunlight projects the arches of a gallery across a tiled walk beside the bay.',
 'Die Sonne projiziert die Bogenformen einer Galerie auf den Fliesenweg über der Bucht.',
 'clay','spark','wink',({v,d,a,h,w,r,n,m,b,dark})=>{
 const sunlit=dark?'#A6686F':m
 return C(r,972,186,69)+P(a,'M0 374L589 340L764 291L918 252L1200 189V440H0Z')+
 P(w,'M0 396L728 312L1200 243V440H0Z')+
 P(sunlit,'M0 413L623 349L1200 283V440H0Z')+
 P(a,'M702 440L793 328L853 320L809 440Z M942 440L919 314L1068 298L1200 418V440Z M487 440L698 343L743 338L612 440Z')+
 L(h,2,'M340 418L1200 347M612 367L1200 309M749 440L826 324M1009 440L950 312')+
 P(d,'M574 345L628 201L858 39L947 0H1200V291H1100V146A112 112 0 0 0 876 146V317H842V224A69 69 0 0 0 704 224V340H684V275A35 35 0 0 0 614 275V351Z')+
 P(h,'M1100 149V300L1147 321V147Q1135 24 993 27Q1097 47 1100 149Z M842 326V217Q834 166 784 155Q857 157 863 221V335Z M684 344V274H692V347Z')+
 P(d,'M0 432L645 341L407 440H0Z')+
 G('spark',star(b,956,274,6)+fleck(v,1004,265,54)+star(n,619,175,4))
})
district('skylight','Winter garden','Unter Glas',
 'The setting sun shines through the curved ribs of a glasshouse and the leaves of a tall palm.',
 'Die Sonne scheint durch die Bögen des Glashauses und durch die Wedel einer Palme.',
 'lagoon','gleam','soft',({m,d,h,w,a,r,b,n,dark})=>{
 const ribs=dark?'#7ECABB':d
 return P(a,'M0 363L607 335L731 285L831 340L1074 262L1200 119V440H0Z')+
 P(m,'M0 415L609 344L813 315L1200 239V440H0Z')+
 P(a,'M699 346V282Q699 111 918 108Q1112 106 1112 254V339Z')+
 C(r,904,212,83)+P(h,'M663 344L736 315L858 321Q843 296 821 279L873 307L864 241L901 308L952 257L927 311L1118 284L1200 341V440H601Z')+
 L(d,8,'M1019 342Q1017 240 972 200')+
 rep(5,i=>T(972,201,P(d,'M0 0Q15 -48 88 -32L44 -17L50 -8Z'),i*70))+
 G('gleam',tint(.38,P(w,'M778 143L696 312L697 276Q696 188 778 143M861 113L735 329H764L893 111Z')))+
 L(ribs,6,'M695 352V282Q695 110 918 108Q1112 106 1112 254V339M697 269H1111M774 337V266Q774 129 918 108Q1061 115 1061 264V339M918 85V349M748 166L1079 166')+
 L(ribs,2,'M852 342Q837 123 917 108Q989 113 997 349M715 209H1100')+
 P(d,'M0 419Q584 363 692 339H1108L1200 272V440H0Z')+
 P(m,'M724 440L880 345H947L1035 440Z')+P(b,'M764 440L896 345H913L846 440Z')+stars(n,[626,218,2],[765,88,5,b])
})
district('tram','Crash site','Absturzstelle',
 'A wrecked freighter rests beneath a sandstone ridge. A winding track leads from a small settlement to the crash site.',
 'Am Fuß eines Sandsteinmassivs liegt das Wrack eines Frachters. Eine geschwungene Spur führt von einer kleinen Siedlung zur Absturzstelle.',
 'cobalt','lamps','soft',({w,b,r,d,h,m,a,n})=>
 P(a,'M0 391L647 295V256H702V289H821V196L930 145V356H1200V440H0Z')+
 P(m,'M0 420L708 287L815 326V162L852 137L890 167V322H1018V240L1117 172L1200 189V440H0Z')+
 P(h,'M963 340V197L1027 154V327H1064V120L1191 66L1200 74V440Z')+
 rep(4,i=>R(w,1090+26*i,158,9,24)+R(b,1090+26*i,210,9,24))+
 P(d,'M0 400L483 392L771 296L1200 370V440H0Z')+
 P(m,'M446 440L768 296L1244 440Z')+
 L(w,3,'M850 440L768 296L1180 440M0 420L275 413')+
 L(n,2,'M595 213L979 106L1200 20M652 163L1158 84')+
 L(n,4,'M703 321V149H819M883 196L840 156L896 129L941 158Z')+
 P(h,'M780 319L780 216L872 179V364Z')+P(r,'M780 287L872 296V344L780 314Z')+
 R(d,868,184,134,189,19)+R(r,864,178,142,176,15)+R(d,873,196,124,80,7)+R(m,881,204,107,64)+
 P(w,'M887 257V204H961L907 257Z')+
 L(d,4,'M934 195V271M805 211V284M838 196V293')+R(white,867,278,136,9)+R(d,904,337,64,10)+
 G('lamps',C(white,887,313,10)+C(white,983,313,10)+R(white,911,184,46,6))+
 P(h,'M0 416L450 395L282 440H0Z M1126 388L1200 403V440H1054Z'))
const route = family('route', 'On the way', 'Unterwegs')
route('bike','The headland road','Straße am Kap',
 'A cyclist climbs a narrow road. The white edge runs right up to the tyres.',
 'Ein Radfahrer erklimmt die Küstenstraße. Die weiße Randlinie führt bis zu den Reifen.',
 'fjord','birds','glide',({n,b,w,d,a,m,h,r,dark})=>{
 const frame=dark?w:d
 return C(r,803,211,79)+
  P(a,'M0 364L669 338L798 283L915 317L1200 303V440H0Z')+
  P(m,'M0 375Q458 335 746 345H1200V440H0Z')+
  fleck(w,639,366,147)+fleck(a,561,386,201)+
  P(h,'M0 418L555 393L490 423L923 328L1120 285L1200 302V440H0Z')+
  P(d,'M0 422Q446 482 847 327Q1072 260 1200 277V440H0Z')+
  P(a,'M364 440Q617 390 866 313Q1075 266 1200 268V314Q950 294 641 440Z')+
  L(w,4,'M631 406Q999 272 1200 303')+
  T(968,301,ring(frame,-61,-34,33,5)+ring(frame,58,-34,33,5)+
   L(b,5,'M-61 -34L-25 -78L-8 -34H-61L-8 -34L35 -78H-25M58 -34L31 -94')+
   L(frame,5,'M-30 -90L-26 -80M-42 -90H-20M24 -94H44Q57 -93 44 -82')+
   L(frame,8,'M-28 -90L1 -67L-12 -35M-25 -90L-7 -61L-20 -17M14 -125L10 -120L14 -96L38 -91')+
   P(r,'M-36 -95Q-14 -142 15 -126L9 -104L-14 -82Z')+
   C(frame,15,-135,12)+P(b,'M0 -140Q8 -160 30 -140Z')+R(d,-92,-77,28,30,4),-12,.87)+
  G('birds',L(n,2,'M696 226Q703 225 711 230Q718 220 723 222M736 203Q745 203 746 207Q751 201 758 201'))+
  P(h,'M814 440L1200 348V440Z')
})
route('snowshoe','Blue run','Blaue Abfahrt',
 'Twin ski tracks weave around a stand of fir trees and disappear into the pass.',
 'Eine doppelte Skispur schlängelt sich um Tannen und verschwindet am Pass.',
 'cobalt','snow','drift',({d,h,n,a,m,w,b,r,dark})=>
 C(r,979,193,85)+
 P(a,'M0 380L425 363L605 290L697 138L786 224L864 168L972 274L1096 215L1200 98V440H0Z')+
 P(w,'M639 233L697 138L768 208L711 179L700 201L681 183Z M795 220L864 168L896 200L860 190L832 213Z M1110 203L1200 98L1200 148L1174 146L1156 180L1141 172Z')+
 P(m,'M0 390L584 323L762 248L882 281L926 256L1000 279L1200 195V440H0Z')+
 P(dark?'#6A91BD':'#E6F1FB','M0 357Q420 403 701 323Q836 285 906 286Q1054 266 1200 324V440H0Z')+
 P(a,'M0 400L604 363Q705 341 813 344Q633 375 460 440H0Z M1096 440L1200 377V440Z')+
 L(b,3,'M971 278C1200 326 818 290 836 338C857 379 1241 315 979 445M982 278C1212 332 842 300 859 334C878 366 1297 321 1037 445')+
 pines(h,[723,351,79],[756,338,126],[792,333,70],[1144,373,117],[1190,354,174])+
 P(m,'M0 421Q501 445 742 339L653 408L583 440H0Z')+
 pines(d,[656,421,144],[600,472,180],[1162,434,162],[1190,441,210])+
 G('snow',stars(n,[752,99,4,b],[777,92,2],[873,63,2],[958,77,5,b],[826,121,3],[722,40,1.8])))
route('ferry','Between islands','Zwischen den Inseln',
 'A small car ferry leaves a forked wake in the strait between two dark headlands.',
 'Zwischen zwei Landzungen zieht eine Autofähre eine helle Kielspur.',
 'steel','wake','wash',({n,b,d,w,h,m,a,r,v,u})=>
 C(r,790,247,89)+stars(n,[611,264,3,b],[696,171,2],[901,183,5,b])+
 P(a,'M0 336L431 358L637 259L727 314L812 318L1004 257L1073 271L1200 193V440H0Z')+
 P(m,'M0 361L481 324L680 290L790 324L987 311L1064 289L1200 258V440H0Z')+
 P(u,'M463 440L659 325H1196V440Z')+
 P(w,'M700 327L912 326L773 334L842 341L706 355L798 363L650 383Z')+
 P(h,'M0 349L569 318L644 313L734 345L545 356L0 418Z M978 306L1200 223V341Z')+
 G('wake',P(w,'M840 354L1091 377L1043 361L1200 358V378L1133 374L1200 403Z')+fleck(v,719,381,107)+fleck(w,842,404,58))+
 P(d,'M794 327H1024L1009 352H830Z')+P(r,'M807 340H1016L1008 350H830Z')+
 R(white,843,294,134,33)+R(white,853,274,48,21)+R(d,885,248,5,35)+
 R(d,846,277,51,11)+R(b,914,270,24,24)+R(d,914,264,24,7)+
 L(d,4,'M851 308H966','10 8')+
 P(d,'M0 387L424 336L547 364L700 440H0Z M1022 440L1200 388V440Z'))
route('signpost','A choice of valleys','Zwei Täler',
 'Blue and red arrows point down two paths that part around a hill.',
 'Blaue und rote Pfeile weisen in zwei Täler. Zwischen den Wegen steigt ein Hügel an.',
 'lagoon','fireflies','wink',({a,w,h,m,d,b,r,n})=>
 C(r,760,229,44)+P(a,'M0 390L551 326L674 239L736 288L865 264L954 208L1063 270L1200 169V440H0Z')+
 P(m,'M0 380L550 337L720 286L861 325L1011 268L1064 281L1200 246V440H0Z')+
 P(h,'M0 410Q475 386 856 325L1055 297L1200 330V440H0Z')+
 P(w,'M689 440Q797 419 881 378Q896 347 743 323L782 324Q924 342 943 365Q978 343 1130 296L1151 294Q1013 365 978 392L924 440Z')+
 P(d,'M0 403L562 364L727 394L671 440H0Z M1090 440L1200 345V440Z')+
 pines(d,[616,399,123],[666,387,173],[701,395,137],[1174,364,151],[1190,365,203])+
 R(d,935,139,14,231)+R(m,942,139,7,231)+
 P(b,'M963 164H818L788 182L818 200H963Z')+P(r,'M919 222H1054L1082 238L1054 256H919Z')+
 C(white,942,182,4)+C(white,942,239,4)+
 G('fireflies',stars(n,[769,132,5,b],[831,257,2],[1096,126,4,b],[1043,181,2])))
route('caravan','The sandstone bend','Die Sandsteinkurve',
 'A camper van follows a hairpin bend along the red walls of a canyon.',
 'Ein Campingbus fährt durch eine Haarnadelkurve am Rand einer roten Schlucht.',
 'clay','dust','drift',({r,b,h,d,w,a,m,n})=>
 C(r,868,214,99)+stars(n,[678,161,4,b],[790,119,2],[985,78,3,b])+
 P(a,'M0 381L598 359L713 304L753 237L831 235L845 266L945 281L995 235L1034 131L1167 120L1200 201V440H0Z')+
 P(m,'M0 390L584 363L661 277L753 277L767 315L982 302L1024 234L1110 227L1134 113L1200 88V440H0Z')+
 P(h,'M0 408L494 361L697 349L812 388L915 387L1200 266V440H0Z')+
 P(w,'M771 440Q601 363 898 318Q1197 295 1024 232Q1265 283 1027 340Q797 389 935 440Z')+
 G('dust',C(a,980,311,14)+C(a,1010,302,13)+C(w,1027,304,6))+
 T(917,336,R(white,-59,-81,122,56,9)+P(r,'M-79 -68H58V-7H-100V-35Z')+
 R(d,-48,-62,43,29,4)+R(d,3,-62,42,29,4)+P(d,'M-76 -62H-59V-33H-91Z')+R(b,-98,-25,159,7)+
 [-63,30].map(x=>C(d,x,-8,15)+C(w,x,-8,6)).join('')+R(d,-43,-94,77,14,5),-8,.83)+
 P(d,'M0 405L601 366L700 388L530 440H0Z M1027 440L1128 310L1154 204L1200 179V440Z'))
route('tunnel','Light at the bend','Licht in der Kurve',
 'Two rails curve out of a dark tunnel. Its mouth frames the sun above the snowfields.',
 'Aus dem Bergtunnel führen zwei Schienen in eine Kurve. Der Ausgang rahmt die Sonne über den Schneefeldern.',
 'steel','snow','drift',({d,b,r,n,a,h,m,w,p,u})=>
 P(h,'M0 390L513 361L667 310L739 175L930 48L1035 30L1130 81L1200 82V440H0Z')+
 P(d,'M0 392L534 368L758 276Q847 44 1082 79L1200 95V440H0Z')+
 P(p,'M814 357V268A148 148 0 0 1 1110 268V357Z')+
 C(r,965,245,69)+P(a,'M814 303L874 228L952 298L1030 230L1110 274V355H814Z')+
 P(w,'M838 273L874 228L922 272L876 248L858 268L866 245Z M991 265L1030 230L1083 260L1034 244Z')+
 P(m,'M814 331L872 291L940 331L990 298L1060 338L1110 287V361H814Z')+
 P(h,'M478 440Q991 359 994 321L1200 440Z')+
 L(u,15,'M418 447Q958 371 990 323M906 447Q1057 337 990 323')+
 L(b,5,'M418 447Q958 371 990 323M906 447Q1057 337 990 323')+
 L(w,3,'M785 340V267A177 177 0 0 1 1139 267V314')+
 G('snow',stars(n,[729,115,3,b],[752,105,6,b],[985,156,2],[932,182,2])))
route('sleigh','Runner marks','Kufenspuren',
 'Two runner tracks stop at a red sled beneath a crooked fir tree.',
 'Unter einer schiefen Tanne enden zwei Kufenspuren an einem roten Schlitten.',
 'fjord','flakes','drift',({a,w,h,m,n,b,d,r})=>
 C(r,817,214,88)+P(a,'M0 378L491 357L728 247L849 311L1062 197L1200 234V440H0Z')+
 pines(m,[686,336,132],[754,318,87],[779,320,111],[1013,323,157],[1080,330,141])+
 P(m,'M0 381Q449 370 760 305L1200 267V440H0Z')+
 P(w,'M0 362Q247 394 722 335Q1066 225 1200 301V440H0Z')+
 L(m,3,'M482 440Q687 351 980 294M643 440Q810 345 986 308')+
 T(978,301,L(d,7,'M-56 -10V15M32 -10V15M-56 -23V1M32 -23V1')+
 L(r,9,'M-71 15H54Q85 15 73 -15M-71 1H51Q67 -1 64 -21')+
 P(h,'M-70 -26H47L56 -8H-65Z')+R(b,-44,-61,62,33,7)+L(d,2,'M69 -17Q136 -142 156 -62'),-5,1.04)+
 T(1127,292,P(d,'M-8 16H11L-3 -74L62 -32L31 -105L51 -78L19 -162L31 -144L0 -246L-30 -167L-9 -178L-58 -86L-26 -115L-91 -48L-15 -62Z')+
 P(w,'M-67 -61L-30 -105L-36 -80L-17 -86Z M31 -125L6 -164L11 -143Z'),8)+
 P(a,'M0 406L424 366L95 440H0Z M1200 318L903 440H1200Z')+
 G('flakes',stars(n,[779,97,5,b],[910,171,2],[933,79,3,b],[854,106,2],[1050,139,3])))
route('camp','The resting place','Der Rastplatz',
 'A pack rests against a log beside a winding stream. A folded map peeks out of the side pocket.',
 'Ein Rucksack lehnt am Stamm vor einer Flussschleife. Eine gefaltete Karte ragt aus der Seitentasche.',
 'lagoon','reflections','wash',({d,h,w,b,a,r,m,v})=>
 C(r,819,179,93)+
 P(a,'M0 355L521 341L735 202L853 277L1133 134L1200 210V440H0Z')+
 P(m,'M0 365L651 278L757 262L832 288L920 264L1200 309V440H0Z')+
 P(w,'M0 417Q232 331 668 337T870 289L825 287Q944 312 717 317T143 347L0 362Z')+
 G('reflections',fleck(v,847,298,54)+fleck(w,803,322,87))+
 pines(h,[1031,308,113],[1062,333,170],[1136,305,155])+
 P(h,'M0 403Q439 345 833 351L926 308L1200 342V440H0Z')+
 T(1072,289,R(d,-112,-29,259,59,9)+C(a,-112,0,29)+ring(h,-112,0,20)+ring(m,-112,0,10),-9)+
 T(965,286,L(d,9,'M-28 -74Q-13 -104 6 -74M38 -42Q102 -31 62 44')+
 R(d,-64,-72,117,129,19)+R(b,-60,-66,113,116,17)+
 R(r,-71,-75,129,40,12)+R(d,-40,-55,9,38,3)+R(d,18,-55,9,38,3)+R(r,-43,-5,81,39,9)+
 P(white,'M-74 0L-92 -40L-79 -48L-67 -46L-52 -55L-53 2Z')+R(d,-85,-5,31,45,7),12)+
 P(d,'M0 418L431 396L582 425L1075 333L1200 352V440H0Z'))
const beyond = family('beyond', 'Deep sky', 'Tiefer Himmel')
beyond('dust','Roche limit','Die Roche-Grenze',
 'A moon breaks into a bright stream of stones where it meets the ring of a red planet.',
 'Ein Mond zerfällt am Ring eines roten Planeten zu einer hellen Spur aus Gestein.',
 'iris','gravel','drift',({d,a,m,h,n,w,b,r,v})=>{
 const orbit=(rx,ry,sw,c)=>T(914,213,'<ellipse fill="none" stroke="'+c+'" stroke-width="'+sw+'" rx="'+rx+'" ry="'+ry+'"/>',-24)
 const debris=(x,y,k,q)=>T(x,y,P(d,'M-27 -12L-7 -26L20 -21L30 0L6 25L-23 13Z')+
 P(w,'M-27 -12L-7 -26L20 -21L0 -10L-7 12Z')+P(b,'M0 -10L20 -21L30 0Z'),q,k)
 return stars(n,[705,75,5,b],[1093,312,4],[1194,102,2],[793,120,2],[653,253,2])+
 orbit(275,67,2,m)+orbit(251,56,11,a)+orbit(237,49,1.8,b)+
 C(r,914,213,122)+P(v,'M792 213A122 122 0 0 1 1019 151Q921 45 792 213Z')+
 P(h,'M1028 169A122 122 0 0 1 838 308Q986 345 1028 169Z')+
 T(914,213,L(a,11,'M-251 0A251 56 0 0 0 251 0')+L(b,2,'M-237 0A237 49 0 0 0 237 0')+L(n,1.6,'M-275 0A275 67 0 0 0 275 0'),-24)+
 G('gravel',debris(737,354,.35,22)+debris(777,332,.25,57)+debris(805,326,.16,0)+debris(833,312,.23,19)+debris(852,305,.1,62))+
 debris(685,358,.99,45)+debris(634,382,.45,10)+
 P(a,'M0 416Q304 319 637 440H0Z M1033 440Q1117 402 1200 343V440Z')+
 P(h,'M0 430L358 409L494 440H0Z M1118 440L1200 381V440Z')
})
beyond('sunspots','The solar limb','Am Sonnenrand',
 'An arch of plasma rises above two sunspots on the curved edge of the sun.',
 'Über zwei Sonnenflecken löst sich ein Plasmabogen vom gekrümmten Sonnenrand.',
 'clay','corona','pulse',({d,h,n,r,v,b})=>
 stars(n,[701,103,7,b],[743,79,2],[933,41,2],[674,220,3,b],[819,104,1.8])+
 G('corona',L(r,20,'M877 271C774 156 919 61 978 124Q1014 156 1034 131Q1060 97 1119 142')+
 L(v,7,'M888 266C773 107 945 85 977 135S1087 87 1130 155')+
 L(v,2,'M857 260C738 149 901 13 997 99Q1044 58 1100 90')+
 C(r,791,182,7)+C(v,1089,93,4)+C(r,865,85,5))+
 P(v,'M465 440Q711 178 1200 112V440Z')+
 P(r,'M481 440Q707 188 1200 124V440Z')+
 P(v,'M651 329Q748 221 1006 175Q754 254 764 295Q746 312 651 329Z M985 359Q1054 275 1200 270V295Q1090 272 985 359Z')+
 T(894,315,E(h,0,0,62,32)+E(d,8,1,39,19)+E(h,96,-12,28,21)+E(d,103,-10,14,10),-22)+
 L(white,2,'M903 203Q1056 144 1166 134M715 301L697 313')+
 P(h,'M0 422Q243 360 590 440H0Z')+P(d,'M0 435L398 413L477 440Z'))
beyond('transit','Contact III','Dritter Kontakt',
 'A tiny dark planet grazes the sun. The open shutters of an observatory trace the same angle.',
 'Ein kleiner dunkler Planet streift den Sonnenrand. Der Spalt der Sternwarte folgt derselben Richtung.',
 'cobalt','disc','track',({d,b,a,h,w,n,r,m})=>
 C(r,986,176,129)+L(n,1.4,'M730 369L1155 47','4 7')+
 G('disc',C(ink,1071,112,17)+C(w,1077,107,3))+
 stars(n,[696,127,7,b],[762,102,2],[1121,279,3],[736,69,2,b])+
 P(a,'M0 359L592 332L721 311L848 325L931 275L1088 354L1200 221V440H0Z')+
 P(m,'M0 389L464 374L745 340L954 365L1166 292L1200 319V440H0Z')+
 P(h,'M0 431L511 379L628 356L872 348L998 391L1200 326V440H0Z')+
 T(746,340,P(d,'M-84 31V-7A84 84 0 0 1 36 -82L0 -8H46L73 -51L85 -4V31Z')+
  P(b,'M-84 -4H86V3H-84Z')+T(11,5,R(d,-8,-83,18,79)+R(w,-10,-89,22,10),52)+
  P(w,'M-79 -17Q-68 -85 4 -90Q-59 -85 -79 -17Z'))+
 P(d,'M0 432L402 396L598 398L648 358H823L1014 411L1200 387V440H0Z'))
beyond('gate','The crossing','Der Übergang',
 'A blue craft flies between rails of light into a broken ring suspended between two rocky walls.',
 'Ein blaues Schiff fliegt auf Lichtbahnen durch einen offenen Ring zwischen zwei Felswänden.',
 'steel','wake','pulse',({d,w,a,m,n,b,r,h})=>
 stars(n,[702,105,4,b],[758,73,2],[1133,144,6,b],[1022,61,2])+
 P(a,'M0 396L571 317L649 212L750 291L890 314L1033 254L1200 64V440H0Z')+
 P(m,'M220 440L636 292L751 336L883 350L1054 292L1200 133V440Z')+
 ring(h,943,226,137,19)+ring(b,943,226,123,3)+ring(w,943,226,115,3)+
 T(943,226,rep(4,i=>T(0,0,L(r,16,'M-62 -122A137 137 0 0 1 64 -121')+R(d,-15,-155,30,50)+R(b,-9,-148,18,19),i*90)))+
 P(h,'M0 400L580 354L709 271L846 362L965 395L1056 272L1200 200V440H0Z')+
 G('wake',P(b,'M391 440L924 243L542 440Z M1066 440L974 248L1200 429V440Z')+
  P(w,'M555 440L921 247L674 440Z M962 239L1154 440H1140Z'))+
 T(940,216,P(b,'M0 -54L47 28L0 6L-48 28Z')+P(d,'M0 -54L0 6L-48 28Z')+P(r,'M-9 13H9L0 58Z'),23)+
 P(d,'M0 418L394 385L686 303L301 440H0Z M1099 353L1200 264V440Z'))
beyond('lunar','The far side','Mondrückseite',
 'A blue satellite arcs past the rim of a cratered moon. A smaller red world hangs over the lunar plain.',
 'Ein blauer Satellit zieht über den Kraterrand. Eine kleine rote Welt steht über der Mondebene.',
 'steel','satellite','glide',({d,h,m,w,r,n,b,a,u,dark})=>{
 const crater=(x,y,k)=>T(x,y,E(w,0,0,59,15)+E(h,0,-4,52,10)+E(d,7,-4,41,8),-6,k)
 return C(r,763,100,49)+stars(n,[663,143,6,b],[844,87,1.5],[1148,81,3])+
 T(947,184,'<ellipse rx="255" ry="76" stroke="'+b+'" stroke-width="2" fill="none"/>',-25)+
 C(dark?u:m,959,211,128)+P(a,'M836 248A128 128 0 0 1 1035 108Q902 86 836 248Z')+
 P(h,'M858 289Q1025 342 1030 106A128 128 0 0 1 858 289Z')+
 C(h,955,177,20)+C(m,960,175,16)+C(h,902,220,12)+C(h,915,237,6)+
 T(947,184,L(n,2,'M-255 0A255 76 0 0 0 255 0'),-25)+
 G('satellite',T(879,291,R(b,-48,-8,96,16)+R(w,-13,-13,26,26)+R(r,-6,-12,12,23),-13))+
 P(m,'M0 364Q329 330 577 374Q877 412 1200 296V440H0Z')+
 P(a,'M0 367Q429 374 579 404Q930 409 1200 336V440H0Z')+
 crater(1007,402,1.32)+crater(829,405,.59)+crater(1142,361,.33)+
 P(d,'M0 391L390 397L740 440H0Z M1122 440L1200 387V440Z')
})
beyond('constellation','True north','Wahrer Norden',
 'The two end stars of the Dipper point beyond the ridge to a bright pole star.',
 'Die beiden Kastensterne des Großen Wagens weisen über dem Grat zum hellen Polarstern.',
 'fjord','north','wink',({a,m,n,b,d,w,h,r})=>
 L(a,2,'M743 27A315 315 0 0 0 1144 363M801 40A251 251 0 0 0 1164 308M877 20A175 175 0 0 0 1120 237')+
 L(n,2,'M630 208L712 183L753 196L787 221L824 281L911 265L902 205L787 221')+
 L(b,1.5,'M911 265L879 54','4 6')+
 stars(b,[630,208,5],[712,183,6],[753,196,5],[787,221,6],[824,281,6],[911,265,8],[902,205,8],[1080,225,2],[687,111,3])+
 G('north',C(r,879,54,10)+star(r,879,54,37)+star(white,879,54,11))+
 P(a,'M0 381L610 322L749 353L834 307L901 338L1031 162L1200 343V440H0Z')+
 P(w,'M966 247L1031 162L1121 259L1047 210L1026 237L1016 211Z')+
 P(m,'M0 405L587 345L767 383L991 306L1200 275V440H0Z')+
 P(h,'M0 408L652 387L1087 358L1200 332V440H0Z')+
 pines(d,[658,405,109],[707,411,128],[739,408,87],[1062,394,66],[1124,423,97],[1190,431,151])+
 P(d,'M0 424L525 403L741 388L989 421L1200 387V440H0Z'))

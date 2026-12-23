const {P,L,R,C,E,T,G,rep,star,stars,pine,pines,fleck}=require('./brush.cjs')
const blade=(f,x,y,deg,k=1)=>T(x,y,P(f,'M-2 0Q-16 -46 0 -95Q-4 -46 2 0Z'),deg,k)
const hill=({a,m,h,d})=>G('wiesen',P(a,'M0 368C353 381 489 320 696 330S1034 284 1200 270V440H0Z')+P(m,'M0 366C344 300 555 402 813 345Q1034 294 1200 353V440H0Z')+P(h,'M0 406Q508 414 878 354Q1096 319 1200 364V440H0Z'))
const pond=({a,m,h,d,w,u})=>G('teich',P(a,'M0 371Q400 369 627 320C832 269 951 373 1200 236V440H0Z')+P(m,'M0 374L508 363L796 299L1011 317L1200 281V440H0Z')+P(w,'M0 379L1200 296V440H0Z')+fleck(u,784,353,58)+fleck(m,1077,363,91)+P(h,'M0 375L553 342L840 326L1011 328L670 369L741 381L519 440H0Z')+P(d,'M0 419L484 371L655 408L598 440H0ZM930 440L1011 394L1200 372V440Z'))
module.exports=[
['poppy','Mohnfeld','Eine rote Mohnblüte überragt die reifenden Samenkapseln am Feldrand.','lagoon',c=>{
 const {a,m,h,d,w,u,p,n,b,r,l,v}=c
 const bud=(x,y,k=1,deg=0)=>T(x,y,P(n,'M-18 0Q-6 7 -10 14Q-19 31 0 42Q20 31 9 14Q7 7 19 0Z')+L(n,3,'M0 42Q-8 96 4 168')+L(l,2,'M2 14Q7 28 0 35'),deg,k)
 return G('licht',stars(n,[816,123,6,b],[724,237,2],[1063,127,2]))+hill(c)+
 G('blumen',bud(1021,245,.95,10)+bud(817,273,.79,-10)+
 L(n,4,'M916 207Q915 301 953 414')+P(r,'M916 233C874 234 812 202 834 144Q852 122 888 151Q931 116 963 146Q1029 123 992 192Q978 227 916 233Z')+
 P(v,'M835 144Q883 114 916 204Q953 126 992 139Q960 169 950 207Q931 231 903 216Q879 167 835 144Z')+E(d,919,200,23,9)+P(r,'M849 198Q924 176 979 206Q931 265 849 198Z')+P(d,'M0 427Q375 362 717 382Q1027 408 1200 342V440H0Z')+blade(d,903,402,-33,.97)+blade(d,944,409,12,.87)+blade(d,978,407,-7,.6))
}],
['sprout','Keimphase','Ein Keimling wächst vor der Sonne aus einem schmalen Felsspalt.','fjord',({a,m,h,d,w,u,p,n,b,r,l,v})=>
 G('himmel',C(r,912,212,90)+stars(n,[683,161,7,b],[813,118,2],[1094,173,2],[1011,79,3]))+
 G('stein',P(a,'M0 392L477 329L740 346L859 310L969 325L1200 295V440H0Z')+P(m,'M0 344L584 363L803 314L970 349L1200 334V440H0Z')+P(h,'M0 397L732 360L849 305L985 313L1200 372V440H0Z'))+
 G('keim',P(d,'M912 271Q827 275 791 201Q889 190 912 271ZM913 233Q901 153 1015 156Q999 228 913 233Z')+L(d,5,'M925 363Q895 239 936 206M917 288L877 233')+L(w,2.4,'M898 255L825 216M921 222L982 173')+
 P(d,'M0 405L587 376L748 379L865 325L927 325L946 340L925 353L950 382L947 440H0ZM949 328L1005 339L1084 389L1200 372V440H956L960 377L943 353L960 341Z')+P(b,'M807 374L840 365L861 377L828 379Z'))
],
['drift','Wunschflug','Drei kleine Schirmchen lösen sich von einer Pusteblume im Gegenlicht.','iris',c=>{
 const {a,m,h,d,w,u,p,n,b,r,l,v}=c
 const seed=(x,y,deg,k=1)=>T(x,y,L(n,1.8,'M0 0V41M0 0L-14 -7M0 0L-8 -14M0 0V-16M0 0L8 -14M0 0L14 -7')+E(b,0,45,2,7),deg,k)
 return G('abend',C(r,844,219,94)+stars(n,[710,204,2],[842,85,6,b],[1108,187,2]))+hill(c)+
 G('wind',L(n,3,'M784 391Q849 286 844 219')+rep(20,i=>T(844,219,L(d,1.9,'M0 0V-54M0 -54L-8 -64M0 -54V-69M0 -54L8 -64'),75+14*i))+C(d,844,219,11)+
 seed(947,157,48,.85)+seed(1004,128,26)+seed(1070,87,63,.68)+P(d,'M0 413C313 371 633 355 866 397Q1046 431 1200 360V440H0Z'))
}],
['bloom','Seerose','Eine rote Seerose öffnet sich auf der Wasseroberfläche. Eine Libelle schwebt darüber.','fjord',c=>{
 const {a,m,h,d,w,u,p,n,b,r,l,v}=c
 const petal=(color,deg,scale)=>T(937,341,P(color,'M0 0Q-55 -41 0 -120Q55 -39 0 0Z'),deg,scale)
 return G('tag',stars(n,[765,177,6],[969,120,2],[1140,196,2.5]))+pond(c)+
 G('bluete',E(h,963,344,119,15)+P(w,'M1066 332L1019 345L1089 344Z')+petal(r,0,1.13)+petal(v,-30,1)+petal(v,30,1)+petal(r,-64,.96)+petal(r,64,.96)+petal(r,0,.62)+fleck(u,924,364,91)+fleck(m,964,380,54))+
 G('libelle',T(864,212,E(b,-17,-8,17,5)+E(b,16,-8,16,5)+E(b,-13,4,14,4)+E(b,13,4,14,4)+C(n,0,-13,4)+L(n,3,'M0 -12V25'),18))
}],
['heron','Flachwasser','Ein Reiher wartet reglos im flachen Wasser vor der Sonne.','clay',c=>{
 const {a,m,h,d,w,u,p,n,b,r,l,v}=c
 return G('licht',C(r,927,230,98)+stars(n,[738,184,6,b],[875,95,2],[1094,117,3]))+pond(c)+
 G('reiher',L(d,4,'M949 257L954 296L964 363M965 260L979 292L977 362')+P(d,'M1030 282Q976 254 953 219C937 196 920 208 905 196Q897 187 916 168Q937 144 901 140Q885 139 875 151L820 165L884 160Q893 167 901 161C879 192 881 211 905 228Q934 278 981 272Z')+C(w,894,149,2.7)+L(w,2,'M931 224Q951 253 984 262')+
 fleck(m,961,361,78)+fleck(u,963,376,43)+blade(d,1064,421,14,1.24)+blade(d,1105,417,-14,1.04)+blade(d,1122,429,22,1.5))
}],
['reeds','Schilfgürtel','Ein roter Mond spiegelt sich zwischen den Rohrkolben eines stillen Sees.','cobalt',({a,m,h,d,w,u,p,n,b,r,l,v})=>{
 const reed=(x,y,k,deg)=>T(x,y,L(l,3,'M0 0Q-5 -87 0 -187')+R(l,-9,-167,18,65,9),deg,k)
 return G('mond',C(r,885,272,74)+stars(n,[691,143,6],[826,171,2,b],[951,121,2],[1028,92,5,b]))+
 G('see',P(a,'M0 369L646 341L760 300L884 322L1100 299L1200 281V440H0Z')+P(m,'M0 370L488 341L742 319L973 317L1200 299V440H0Z')+P(w,'M0 381L694 321L1200 319V440H0Z')+fleck(r,886,323,100)+fleck(v,878,334,69)+fleck(v,899,348,47)+fleck(u,826,365,73)+fleck(u,950,387,85))+
 G('ufer',P(h,'M0 381Q501 279 827 384L693 389L805 406L668 440H0ZM1200 357L1031 374L1200 398Z')+P(d,'M0 392Q392 315 791 431L708 440H0ZM795 440L1200 365V440Z')+
 reed(1093,418,1.42,-7)+reed(1130,417,1.13,9)+reed(727,445,.9,-11)+blade(d,1052,418,-26,1.55)+blade(d,1074,418,16,1.22)+blade(d,1120,408,-16,.91)+blade(d,1161,408,7,1.85)+blade(d,697,440,13,1.18)+blade(d,662,441,-14,1.46))
}]
]

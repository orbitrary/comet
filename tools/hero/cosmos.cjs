const {P,L,R,C,E,T,G,rep,star,stars,pine,pines,fleck}=require('./brush.cjs')
const orbit=(f,x,y,rx,ry,deg=0)=>T(x,y,'<ellipse rx="'+rx+'" ry="'+ry+'" stroke="'+f+'" stroke-width="2" fill="none"/>',deg)
module.exports=[
['phases','Lunation','Vom Neumond zum Vollmond wachsen fünf Phasenscheiben über einer zerklüfteten Landschaft.','steel',({a,m,h,d,w,u,p,n,b,r,l,v})=>
 G('himmel',stars(n,[776,249,2],[894,91,5,b],[1038,103,2],[935,278,3,b]))+
 G('monde',C(l,700,221,31)+C(d,700,221,29)+T(801,178,C(r,0,0,30)+P(d,'M0 -30A30 30 0 0 0 0 30Q34 0 0 -30Z'))+
 T(902,158,C(r,0,0,31)+P(d,'M0 -31A31 31 0 0 0 0 31Z'))+T(1003,178,C(r,0,0,30)+P(d,'M0 -30A30 30 0 0 0 0 30Q-34 0 0 -30Z'))+C(r,1104,221,31))+
 G('grat',P(a,'M0 371L591 333L703 267L754 300L779 289L888 352L1004 257L1093 310L1200 260V440H0Z')+P(m,'M0 358L625 353L751 319L784 336L815 326L910 367L1083 317L1200 315V440H0Z')+P(h,'M0 404L476 372L798 390L1026 331L1200 356V440H0Z')+P(d,'M0 423L533 402L642 364L938 398L1200 373V440H0Z'))
],
['pulsar','Pulsar','Zwei gebündelte Lichtstrahlen und Feldlinien umgeben einen roten Neutronenstern.','iris',({a,m,h,d,w,u,p,n,b,r,l,v})=>
 G('himmel',stars(n,[745,103,6],[813,256,2],[1058,82,2],[1095,196,3,b],[732,270,2.4,b]))+
 G('feld',T(912,190,rep(3,i=>orbit(l,25+i*10,0,31+i*12,43+i*13)+orbit(l,-25-i*10,0,31+i*12,43+i*13))+
 P(b,'M0 0L-14 -165H14L0 0L14 165H-14Z')+C(r,0,0,36)+L(v,3,'M-23 -4Q-20 -21 -7 -23'),41))+
 G('rand',P(a,'M0 423Q504 376 835 330T1200 320V440H0Z')+
 P(m,'M0 423Q641 349 931 348T1200 328V440H0Z')+P(h,'M0 426Q433 322 795 382T1200 342V440H0Z')+P(d,'M0 417Q351 365 742 419T1200 379V440H0Z'))
],
['sail','Sonnenwind','Ein kleines Raumfahrzeug breitet vier dreieckige Sonnensegel zwischen zwei Welten aus.','cobalt',({a,m,h,d,w,u,p,n,b,r,l,v})=>
 G('himmel',C(r,1040,165,73)+stars(n,[750,126,5,b],[959,69,2],[702,281,2],[1059,255,3],[1164,184,2,b]))+
 G('sonde',L(l,2,'M659 356Q747 346 836 270','3 7')+T(875,214,
 L(n,2,'M-78 -78L78 78M-78 78L78 -78')+rep(4,i=>T(0,0,P(i%2?a:b,'M-68 -72L0 -5L68 -72Q3 -61 -68 -72Z'),i*90))+
 R(n,-13,-13,26,26,4)+C(p,0,0,6),-22))+
 G('rand',P(a,'M0 440Q562 350 749 382Q926 310 1200 257V440Z')+P(m,'M0 438Q582 363 777 396Q1025 303 1200 289V440H0Z')+P(h,'M533 440Q925 345 1200 305V440Z')+P(d,'M0 440Q549 342 953 440Z'))
],
['libration','Lagrange-Punkt','Eine kleine Sonde hält Position auf der Verbindungslinie zwischen zwei Himmelskörpern.','fjord',({a,m,h,d,w,u,p,n,b,r,l,v})=>
 G('raum',stars(n,[686,139,3],[912,94,5],[1092,118,2],[891,268,2.8,b])+
 L(l,2,'M652 313L1156 135','4 7')+T(775,270,C(r,0,0,83)+P(v,'M-41 -72Q-96 -5 -40 72A83 83 0 0 1 -41 -72Z'),23)+C(b,1100,155,40)+C(w,1115,143,10)+C(w,1105,170,4))+
 G('sonde',orbit(l,981,196,25,61,-20)+T(981,196,R(n,-36,-12,72,24,3)+R(p,-18,-13,36,26)+L(n,4,'M-26 0H26')+C(n,0,0,12)+C(p,0,0,5),-20))+
 G('felsen',P(a,'M0 422L536 390L680 363L782 371L919 337L1012 319L1200 271V440H0Z')+P(m,'M0 427L537 390L740 401L814 376L972 368L1101 293L1200 280V440H0Z')+P(h,'M0 418L388 349L724 399L929 422L1200 323V440H0Z')+P(d,'M0 440L394 376L883 440L1200 365V440Z'))
],
['black-hole','Akkretionsscheibe','Ein schmales Band aus rotem Licht biegt sich um ein Schwarzes Loch.','clay',({a,m,h,d,w,u,p,n,b,r,l,v})=>
 G('raum',stars(n,[709,109,3],[767,267,2.4],[1074,91,6,b],[1068,295,2],[1145,205,2,b],[917,66,2.5]))+
 G('licht',T(924,202,
 P(r,'M-101 0A101 101 0 0 1 101 0H86A86 86 0 0 0 -86 0ZM-92 0A92 92 0 0 0 92 0H84A84 84 0 0 1 -84 0Z')+
 C(d,0,0,79)+
 P(r,'M-218 0C-218 -18 -116 -13 -99 -35L-100 -18C-103 -10 -178 -11 -178 0S178 13 178 0Q174 -8 100 -13L100 -25C127 -14 218 -14 218 0S-218 27 -218 0Z')+
 P(v,'M-215 2Q-22 21 215 2Q8 36 -215 2Z')+
 L(l,1.8,'M-101 -41A109 109 0 0 1 77 -77M-66 75A100 100 0 0 0 83 56'),-14))+
 G('rand',P(a,'M0 375Q470 344 862 377T1200 353V440H0Z')+P(m,'M0 384Q550 351 970 400T1200 372V440H0Z')+P(h,'M0 406Q558 359 919 413Q1106 433 1200 376V440H0Z')+P(d,'M0 428Q528 375 898 439L1200 409V440H0Z'))
],
['orrery','Planetarium','Ein mechanisches Modell zeigt drei Planeten auf ihren geneigten Kreisbahnen.','iris',({a,m,h,d,w,u,p,n,b,r,l,v})=>
 G('himmel',stars(n,[701,165,2],[781,96,6,b],[1100,114,2],[1154,259,3]))+
 G('modell',P(n,'M919 193H929V279L953 333H895L919 279Z')+C(r,924,192,42)+
 [73,121,173].map(x=>orbit(l,924,192,x,x*.31,-14)).join('')+
 C(b,766,247,19)+C(n,995,172,10)+C(u,1037,153,15)+C(b,924,265,7)+
 R(n,878,321,92,14,4)+R(n,861,335,126,9,3))+
 G('podest',P(a,'M0 400L507 359L738 343H1200V440H0Z')+P(m,'M0 402L777 376L930 355L1200 365V440H0Z')+P(h,'M0 383L524 364L700 399L1200 375V440H0Z')+P(d,'M0 410L556 378L847 431L1200 397V440H0Z'))
]
]

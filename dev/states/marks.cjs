// An orbit, an ink star, a blue point, and one flat, warm-red symbol.
module.exports=({R,A,T,W,shape,line,dot,rect,place})=>{
 const add=(x,y,path)=>dot(x,y,21,W)+dot(x,y,17,A)+line(path,W,5)
 const letter=rect(-59,-39,118,78,11)+line('M-54-29L0 9L54-29',W,6)
 const person=(x,y,s,color)=>place(x,y,0,'<g transform="scale('+s+')">'+dot(0,-24,24,color)+shape('M-45 38Q-44 7 0 7Q44 7 45 38V45H-45Z',color)+'</g>')
 const warning=add(202,132,'M202 123V132M202 141v.2')
 const cloud=shape('M127 139A32 32 0 0 1 120 76A43 43 0 0 1 201 78A31 31 0 0 1 195 139Z')
 return {
 cart:line('M92 52H110L130 126H202',R,8)+shape('M115 69H226L210 113H126Z')+line('M143 85H197',W,5)+dot(139,143,10)+dot(195,143,10),
 orders:shape('M99 77L159 46L220 77L160 108ZM99 84L157 114V164L99 133ZM164 114L220 84V134L164 164Z')+shape('M124 64L136 58L193 88V118L182 124V94Z',A),
 receipt:place(160,100,6,shape('M-42-55H42V55L28 46L14 55L0 46L-14 55L-28 46L-42 55Z')+line('M-25-35H25M-24-18H0M20-18H23M-24-3H0M20-3H23M-25 16H25M8 31H24')),
 favorites:shape('M160 153C144 138 88 109 98 75C106 49 137 42 160 66C183 42 214 49 222 75C232 109 176 138 160 153Z')+line('M113 83Q115 65 134 67',W,6),
 history:line('M112 92A49 49 0 1 1 121 130',R,12)+shape('M89 82L128 87L106 110Z')+line('M160 70V101L183 114',A,7)+dot(160,100,7,A),
 photos:place(160,100,-8,rect(-61,-45,122,90,9)+dot(30,-21,10,W)+shape('M-49 32L-13-15L1 4L12-5L48 32Z',W)),
 videos:rect(98,58,124,84,8)+[108,202].map(x=>[65,82,99,116,133].map(y=>rect(x-4,y-4,9,9,2,W)).join('')).join('')+shape('M144 76L183 100L144 124Z',W),
 audio:shape('M129 115V65L206 43V117L195 125V72L141 88V130Z')+dot(120,130,21)+dot(185,116,21),
 microphone:rect(139,43,42,71,21)+line('M122 95A38 38 0 0 0 198 95M160 136V154M140 154H180',R,8)+line('M111 53L209 151',W,15)+line('M111 53L209 151',A,8),
 team:person(120,93,.7,A)+person(200,93,.7,A)+person(160,107,1.08,W)+person(160,107,.9,R),
 invites:place(160,100,-6,letter)+add(209,57,'M200 57H218M209 48V66'),
 contacts:rect(115,45,87,110,9)+rect(208,60,8,34,4,A)+rect(208,101,8,34,4,A)+[72,100,128].map(y=>line('M118 '+y+'h8',W,12)+line('M108 '+y+'h18',T,6)).join('')+person(164,100,.56,W),
 profile:person(160,100,.9,R)+line('M105 69V51H124M196 51H215V69M105 131V149H124M196 149H215V131',A,6),
 tickets:place(160,100,-18,shape('M-62-35H62V-11A11 11 0 0 0 62 11V35H-62V11A11 11 0 0 0-62-11Z')+shape('M-15-22L-9-6L9-6L-5 5L0 21L-15 11L-30 21L-25 5L-39-6L-21-6Z',W)+line('M26-30V30',W,4,'stroke-dasharray="1 9"')),
 expired:place(160,100,-37,line('M-12-24H-38A24 24 0 0 0-38 24H-12M12-24H38A24 24 0 0 1 38 24H12M-36 0H-16M16 0H36',R,13)+line('M0-17V-42M0 17V42',A,6)),
 verify:place(160,100,0,letter)+add(202,133,'M193 132L200 139L211 126'),
 blocked:shape('M138 47H182L213 78V122L182 153H138L107 122V78Z')+line('M136 100H184',W,14),
 sync:cloud+dot(194,74,28,W)+dot(194,74,24,A)+line('M187 64V84M201 64V84',W,7),
 storage:shape('M99 104L120 56H200L221 104Z')+rect(99,111,122,35,7)+line('M116 128H148',W,5)+dot(197,129,6,W)+warning,
 corrupt:shape('M116 45H170V73H201V94L153 77L162 96L116 99ZM178 45L201 66H178ZM116 108L176 103L168 92L201 104V155H116Z')+line('M132 127H183M132 139H162',W,5),
 archive:rect(100,50,120,26,8)+rect(110,83,100,68,6)+rect(143,98,34,12,4,W),
 reports:line('M108 52V150H217',T,5)+rect(122,103,22,33,4)+rect(153,63,22,73,4)+rect(184,87,22,49,4,A),
 tasks:rect(115,53,90,103,10)+rect(136,46,48,20,6,W)+rect(140,41,40,20,5,A)+[83,107,131].map(y=>line('M130 '+y+'l5 5l9-10M157 '+y+'h30',W,5)).join(''),
 location:shape('M160 147C152 133 119 106 119 84A41 41 0 1 1 201 84C201 106 168 133 160 147Z')+dot(160,84,17,W)+dot(160,84,9,A)+line('M133 132H120L103 154H217L200 132H187',T,4),
 weather:place(0,-16,0,cloud)+line('M133 133L124 147M163 133L150 155M193 133L184 147',A,7),
 battery:rect(97,67,118,66,9)+rect(221,86,9,28,4)+rect(107,76,98,48,4,W)+rect(114,83,15,34,4,R)+shape('M164 60L137 108H159L151 142L188 91H164L176 60Z',A),
 language:dot(160,101,54)+line('M110 85H210M110 117H210M159 49Q114 101 159 154Q204 101 159 49',W,5)+shape('M184 47H227V80H202L187 94V80H184Z',A)+line('M196 61H215',W,4),
 'coming-soon':shape('M146 44H174L181 63H139ZM136 71H184L192 93H128ZM125 101H195L206 132H114Z')+rect(98,138,124,16,6)+line('M115 66L102 52M205 66L218 52',A,5)
 }
}

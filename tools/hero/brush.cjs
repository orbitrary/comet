/* Orbitrary vector brushes for a 1200 × 440 canvas. */
const P=(f,d)=>'<path fill="'+f+'" d="'+d+'"/>'
const L=(f,w,d,dash='')=>'<path fill="none" stroke="'+f+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" d="'+d+'"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>'
const R=(f,x,y,w,h,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'"/>'
const C=(f,x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>'
const E=(f,x,y,a,b)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'"/>'
const transform=(value,s)=>'<g transform="'+value+'">'+s+'</g>'
const T=(x,y,s,deg=0,k=1)=>transform('translate('+x+' '+y+') rotate('+deg+') scale('+k+')',s)
const G=(name,s)=>'<g data-layer="'+name+'">\n'+s+'\n</g>\n'
const rep=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('')
// Distance, middle ground, hillside, silhouette, light and reflection.
const tones={
 cobalt:['BACDE7 7294BB 36577F 172B46 E9F1F8 6389B3','293E66 1B3255 0E233E 071221 A4BFDF 395988'],
 fjord:['B7DCD9 73AFB4 296073 112E43 E3F4EF 80BFD0','254758 163844 0F273B 061923 97C8D6 235570'],
 iris:['CBC0D9 8D80AD 534069 262040 F0E9F7 948CC3','3B3159 2D2446 1B1630 0F0F21 C2B6D7 484B84'],
 clay:['E3C6AE BB8271 76495B 312438 FFF0D7 DE9977','603648 442D42 2D2033 161525 E8BBA4 864F61'],
 lagoon:['C1DFD3 70AAA6 28655F 103B43 E0F3DC 6FAD95','284B4C 1B3B40 0D2B33 07191F ABCFAE 2E605A'],
 steel:['D3D7E2 8A9EBB 546282 24304E F2F4FF 97B1D7','273757 1C2A48 11223D 070F22 B8C8EB 475882']
}
function inks(key,dark){
 const [a,m,h,d,w,u]=tones[key][+dark].split(' ').map(x=>'#'+x)
 return {a,m,h,d,w,u,dark,
  p:dark?'#101D33':'#FFF9EF',n:dark?'#FFF9EF':'#101D33',
  b:dark?'#76B8FF':'#1559E9',r:dark?'#FF5041':'#F33E2E',
  l:dark?'#A1B6D8':'#465778',v:dark?'#FF997E':'#FB8B69',
  // Shared materials for the half-scale scene drawings.
  coral: dark ? '#FF9973' : '#FB8B69',
  amber: dark ? '#FFE5A6' : '#FFCA91',
  ivory: dark ? '#FFE5A6' : '#FFFCF5',
  slate: dark ? '#42607E' : '#707D9D',
  carbon: dark ? '#080E1C' : '#162238',
  oxide: dark ? '#B93445' : '#C73532',
  alloy: dark ? '#2B3D60' : '#82A5D1',
  glass: dark ? '#90B6ED' : '#C9DEFA',
  sand: dark ? '#FFDFB1' : '#FFCC8F',
  rim: dark ? '#E7F5FF' : '#11233D',
  kelp: dark ? '#6EA197' : '#386960',
  foam: dark ? '#CCEBE9' : '#D1F3E0',
  jade: dark ? '#24AC93' : '#008164',
  frost: dark ? '#E8F4FF' : '#FFFCF5',
  secondary: dark ? '#B5C4DF' : '#495974'
 }
}
const star=(f,x,y,k=6)=>T(x,y,P(f,'M-1 0Q-.09 -.09 0 -1Q.09 -.09 1 0Q.09 .09 0 1Q-.09 .09 -1 0Z'),0,k)
const stars=(f,...pts)=>pts.map(([x,y,r,k])=>r>=5?star(k||f,x,y,r):C(k||f,x,y,r)).join('')
const pine=(f,x,y,k)=>T(x,y,P(f,'M-3 0V-12H-19L-11 -35H-16L-7 -61H-12L0 -100L12 -61H7L16 -35H11L19 -12H3V0Z'),0,k/100)
const pines=(f,...pts)=>pts.map(p=>pine(f,...p)).join('')
const fleck=(f,x,y,width)=>T(x,y,P(f,'M-53 0L45 -1L22 2L8 3L37 4L-29 6L-11 4L-19 2L-46 2Z'),0,width/100)
const ripple=(f,x,y,k)=>transform('translate('+x+' '+y+') scale('+k+')',P(f,'M-49 0L45 -1L22 1L8 3L37 4L-29 6L-11 4L-19 2L-46 2Z'))
function stage(f,source){
 const c=inks(f,source.dark)
 return G('himmel',R(c.p,0,0,1200,440))+source.draw(c)
}
module.exports={inks,P,L,R,C,E,T,G,transform,rep,star,stars,pine,pines,fleck,ripple,stage}


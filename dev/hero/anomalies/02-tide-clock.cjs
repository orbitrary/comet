'use strict'
const {P, T, G, C, star, ring, ticks, arc, fade} = require('./marks.cjs')

module.exports = {
  title: "Tide clock",
  title_de: "Die Gezeitenuhr",
  alt: "Four lunar phases mark a dark ring standing in the water. A long hand points to the red full moon.",
  alt_de: "Vier Mondphasen sitzen auf einem dunklen Ring im Wasser. Der lange Zeiger weist zum roten Vollmond.",
  ink: 'clay',
  motion: {"glare":"wink","water":"wash"},
  draw
}

function dial(c) {
  const metal=c.dark?c.u:c.h
  const outer=ring(metal,0,4,73,73,0,10)+ring(c.d,0,0,73,73,0,9)+
    ring(c.u,0,0,69,69,0,1.35)+ticks(c,c.u,0,0,65,48,0,360,3,1.3)+
    arc(c,c.b,0,0,73,-73,-14,2.4)+arc(c,c.r,0,0,73,108,165,2.4)+
    arc(c,c.dark?c.w:c.u,0,0,73,-170,-109,2)+arc(c,c.dark?c.w:c.u,0,0,73,15,75,2)
  const moons=C(c.d,0,0,6)+ring(c.u,0,0,48,48,0,1,6.3)+
    C(c.d,0,-73,17)+C(c.r,0,-73,13.4)+
    C(c.d,73,0,14)+C(c.w,73,0,10)+P(c.r,'M73-10A10 10 0 0 1 73 10Z')+
    C(c.d,-73,0,14)+C(c.w,-73,0,10)+P(c.r,'M-73-10A10 10 0 0 0-73 10Z')+
    C(c.d,0,73,15)+C(c.r,0,73,11)+C(c.d,0,73,9)
  const needle=P(c.b,'M0-57L5 0L0 28L-5 0Z')+P(c.w,'M0-51V21L-3.5 0Z')+
    C(c.d,0,0,8)+C(c.r,0,0,5.4)+C(c.i,0,0,2.3)+G('glare',star(c.i,0,-73,5.9))
  return T(456,104,outer+moons+needle,25)
}

function draw(c,mark) {
 const sky=mark(`b*329 71 4.6|n372 48 1.3|b564 52 1.45|n*557 106 3.7
 aM0 192L191 168L248 152L304 153L368 123L405 147L458 134L497 118L540 127L600 99V220H0Z
 mM0 204L255 164L336 154L393 139L435 154L512 131L545 138L600 123V220H0Z
 hM0 205L186 183L249 179L309 164L365 169L427 154L504 161L600 147V220H0Z
 uM0 206L322 172L600 164V220H0Z
 aM202 197L351 176L541 167L465 180L493 188L350 217L377 200Z`)
 const reflection=fade(.64,mark('hM401 173L420 178L448 181L490 178L516 171L483 184L437 186L463 188L449 192L405 185L419 183Z|hM414 190L479 186L451 194L475 195L443 198L417 193Z|rM467 191L504 186L493 192L471 193L478 196L457 197Z'))+
    G('water',mark('@thin w 390 180 79 0|@thin w 480 193 67 -2|@thin r 457 198 44 -1|@thin m 417 209 110 -2'))
 const banks=mark(`dM0 217L207 189L296 179L349 182L379 193L313 190L328 201L247 220H0Z
 hM0 220L209 192L276 185L307 186L281 191L258 191L277 194L112 220Z
 dM416 220L544 190L511 186L570 173L556 172L600 152V220Z
 hM476 218L574 188L553 185L600 172L587 187L559 203Z`)
 return sky+reflection+dial(c)+banks
}

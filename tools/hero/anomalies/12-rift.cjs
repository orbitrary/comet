'use strict'
const {G, P, L, C, T, star} = require('./marks.cjs')

module.exports = {
  title: "A world in pieces",
  title_de: "Scherbenwelt",
  alt: "A glowing rift splits the icy crust of a planet. Slabs of ice and rock drift away in a long arc.",
  alt_de: "Ein glühender Riss teilt die Eiskruste eines Planeten. Schollen und Geröll ziehen in einem weiten Bogen davon.",
  ink: 'cobalt',
  motion: {"mantle":"pulse","drift":"glide"},
  draw
}

function fault(c) {
 const upper=P(c.d,'M-79 0A79 79 0 0 1 79 0L45 6L34-4L13 6L-1-8L-26 5L-33-4L-59 8Z')+
 P(c.q,'M-79 0A79 79 0 0 1 79 0L42-16L31-30L4-12L-9-24L-33-4L-56-5Z')+
 P(c.j,'M-79 0A79 79 0 0 1 56-55L35-52L6-23L-6-34L-30-14L-51-23Z')+
 P(c.f,'M-79 0A79 79 0 0 1 56-55L37-64L18-47L-2-58L-23-43L-35-47L-56-20L-58-34Z')+
 L(c.b,1.3,'M-79 0A79 79 0 0 1 43-66')+
 P(c.i,'M-71-30Q-45-83 20-76L-14-67L-33-52L-49-47L-55-39Z')+
 P(c.b,'M23-45L13-24L1-16L14-21L13 6L24-23L21-28L42-41L20-34Z')+
 P(c.v,'M-79 0L-59 3L-32-11L-26 0L0-17L15-1L36-9L45 1L79 0L45 6L34-4L13 6L-1-8L-26 5L-33-4L-59 8Z')
 const lower=P(c.d,'M79 0A79 79 0 0 1-79 0L-58 9L-34-4L-25 7L0-7L11 7L32-4L46 8Z')+
 P(c.h,'M79 0A79 79 0 0 1-60 51L-28 37L-17 42L-2 17L25 25L54 9Z')+
 P(c.u,'M79 0A79 79 0 0 1-20 76L22 57L20 49L51 37L43 31L62 28Z')+
 P(c.f,'M79 0A79 79 0 0 1 35 71L55 52L59 41L71 32L74 17Z')+
 P(c.o,'M-79 0L-58 9L-34-4L-25 7L0-7L11 7L32-4L46 8L79 0L45 14L33 2L10 15L1 3L-22 13L-23 27L-38 35L-45 54L-43 33L-33 23L-44 10L-58 16Z')+
 L(c.r,1.8,'M-31 6L-27 21L-41 33L-47 50M-27 21L-19 25M32-1L37 19L23 34L22 49')+
 L(c.w,1.3,'M62 36L31 49L27 57M-71-31L-44-44')
 const heart=G('mantle',P(c.r,'M-77-9L60-23L80 8L55 20L-45 25L-76 9Z')+
   P(c.s,'M-75-3L-61-4L-30-10L-3-7L14-13L37-9L76 4L51 8L21 6L-7 11L-30 4L-60 6Z')+
   C(c.i,0,0,8)+star(c.i,0,0,21))
 return heart+T(-2,-8,upper)+T(2,8,lower)+star(c.i,0,0,12)
}

function draw(c,mark){
 const sky=mark(`n*311 67 5|b364 30 1.65|n*552 35 4|b560 48 1.3
 aM0 213Q369 200 600 50V220H0Z
 mM0 218Q417 201 600 83V220Z
 hM110 220Q421 206 600 103V220Z
 dM237 220Q465 209 600 127V220Z`)
 const trail=mark(`aM191 202C315 208 360 141 433 92Q514 19 600 52Q477 39 395 140Q321 207 191 202Z
 uM282 220Q476 219 600 142Q556 189 455 220Z
 @dust q 241 204 336 182 391 115 6 36 .8
 @dust w 355 207 545 209 606 131 5 31 .82`)
 const debris=G('drift',mark(`@debris f j h 342 128 .73 -18|@debris u h d 313 168 .6 13
 @debris w b d 289 178 .25 31|@debris f b q 350 79 .29 44|@debris w m h 355 161 .4 13
 @debris f j d 552 99 .69 31|@debris w h d 577 83 .43 -23|@debris f m d 564 136 .29 10
 @debris w m d 536 175 1.1 -12|@debris m h d 523 190 .41 9|@debris f u h 301 203 .37 5`))
 return sky+trail+T(448,103,fault(c),-26)+debris
}

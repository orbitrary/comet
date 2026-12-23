'use strict'
const {R,W,A,I,S,p,l,dot,disc,oval,ring,box,g,tr,rep,star,gear,sun}=require('./primitives.cjs')
module.exports=['Communication','Kommunikation',[
  ['envelope','Letter','Brief',23,
    box(4,22,112,76,10)+l('M5 26 54 65Q60 70 66 65L115 26M12 95 43 58M108 95 77 58',5),-12],
  ['conversation','Conversation','Gespräch',10,
    p('M44 47H100Q119 47 119 66V79Q119 96 101 96V112L81 96H44Q27 96 27 79V66Q27 47 44 47Z')+
    box(0,8,98,72,27,W)+p('M26 12H68Q93 12 93 37V51Q93 75 69 75H45L19 93V74Q1 69 1 50V37Q1 12 26 12Z')+
    dot(26,43,5.5)+dot(47,43,5.5)+dot(68,43,5.5)],
  ['team','Team','Team',0,
    disc(23,43,16)+disc(97,43,16)+box(1,63,118,32,14)+disc(60,37,26,W)+disc(60,37,21)+
    p('M15 102Q18 57 60 57Q102 57 105 102Z',W)+p('M20 103Q24 62 60 62Q96 62 100 103Z')],
  ['megaphone','Announcement','Durchsage',9,
    p('M5 44H34V80H5Q0 80 0 75V49Q0 44 5 44ZM39 44L89 20V104L39 80ZM14 85H31L44 108H23Z')+
    l('M89 16V108',7,R)+l('M104 62H119M101 42 113 32M101 82 113 92',5,R),-16],
  ['bell','Notification','Benachrichtigung',15,
    p('M22 55A38 38 0 0 1 98 55Q98 78 109 88Q114 94 105 94H15Q6 94 11 88Q22 78 22 55ZM46 99A14 14 0 0 0 74 99Z')+
    disc(60,14,9)+l('M36 58Q36 39 52 33',5)+l('M6 48Q9 28 24 16M114 48Q111 28 96 16',5,R),12],
  ['translation','Translation','Übersetzung',4,
    p('M10 15H64Q74 15 74 25V73Q74 83 64 83H34L12 100V83H10Q0 83 0 73V25Q0 15 10 15Z')+
    l('M13 65 28 30 43 65M19 53H37',5)+box(49,39,75,66,13,W)+
    p('M64 44H109Q120 44 120 55V88Q120 99 109 99V113L90 99H64Q54 99 54 89V55Q54 44 64 44Z')+
    l('M67 61H106M86 54V61M77 62Q82 80 102 87M97 62Q91 80 71 87',4.5)],
  ['plane','Paper plane','Papierflieger',3,
    p('M-3 49 117 8 44 68ZM117 14 50 72 92 110ZM43 77 63 94 43 109Z'),-6],
  ['support','Support','Unterstützung',0,
    p('M60 109C48 99 4 72 4 43C4 10 39 1 60 29C81 1 116 10 116 43C116 72 72 99 60 109Z')+
    star(37,44,15)+star(23,32,6),-10],
  ['presentation','Presentation','Präsentation',18,
    box(7,18,106,65,5)+box(0,5,120,9,4)+l('M60 82V92L40 112M60 92 80 112',6,R)+
    p('M44 30A21 21 0 1 0 65 51H44ZM49 26V46H69A20 20 0 0 0 49 26Z',W)+l('M76 42H99M76 56H93',5)],
  ['wave','Greeting','Gruß',5,
    p('M22 75V29A7 7 0 0 1 36 29V57H40V13A7 7 0 0 1 54 13V54H58V9A7 7 0 0 1 72 9V55H76V20A7 7 0 0 1 90 20V66L101 53Q110 46 115 56Q117 61 113 67L90 104C72 128 22 118 22 75Z')+
    l('M87 68Q66 70 64 92',5)+l('M4 35Q3 14 20 6M112 88Q111 105 96 114',5,R),-18],
  ['location','Meeting point','Treffpunkt',21,
    p('M60 103Q18 65 18 42A42 42 0 0 1 102 42Q102 65 60 103Z')+dot(60,42,21)+
    l('M31 88C-19 97 8 115 60 115S139 97 89 88',6,R)],
  ['mailbox','Mailbox','Briefkasten',13,
    p('M3 83V51A30 30 0 0 1 63 51V83ZM48 21H87Q116 21 116 51V83H68V51Q68 29 48 21ZM48 88H72V116H48Z')+
    l('M17 53H49',6)+box(78,20,14,47,5,W)+box(82,2,6,60,3)+box(82,2,32,14,2)]
]]

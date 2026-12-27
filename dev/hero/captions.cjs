// English captions and layer-specific motion for the first 66 scenes.
const labels={
 quiet:'Quiet horizons',coasts:'Coasts',summits:'Summits',flight:'Flight paths',wilds:'In the wild',places:'Structures',cosmos:'Celestial mechanics',lines:'Orbits',horizons:'Horizons'
}
const rows=`
quiet-orbit|Orbit|A blue satellite arcs over forested hills and a red sun.|satellit|track
quiet-tides|Tides|Three ripples in a still lake echo the red sun.|wellen|wash
quiet-airmail|Air mail|A blue paper plane traces an arc over green hills.|papierflieger|glide
quiet-broadcast|Beacon|A transmitter sends three radio waves into the sunset.|sender|pulse
quiet-pass|Mountain pass|A winding trail leads between blue ridges towards the red sunrise.|himmelspunkte|rise
quiet-crescent|Crescent|A red crescent casts a narrow light over violet dunes.|finsternis|rise
coasts-buoy|Echo sounding|Fine rings spread from a blue buoy in a still bay.|echo|wash
coasts-fluke|Deep dive|Three drops follow the tail of a diving whale across a low sun.|wellen|wash
coasts-sea-stack|Sea arch|A small boat crosses a ray of sunlight beneath a stone arch.|kahn|sail
coasts-submerge|Submerged|A tiny submarine follows a shoal of fish below the surface.|schwarm|glide
coasts-kayak|Against the current|A lone kayak slips through a narrow channel between wooded shores.|paddel|sail
coasts-ice-floe|Drift ice|A blue pennant marks an iceberg beneath the red polar sun.|scholle|wash
summits-cable-car|Cable car|A small gondola crosses a mountain valley on two cables.|gondel|pulse
summits-cairn|Trail marker|Three flat stones mark the path above a sea of clouds.|nebel|pulse
summits-camp|Bivouac|A pair of pines shelters a lone tent under the crescent moon.|nacht|rise
summits-span|Rope bridge|A suspension bridge spans a deep ravine.|licht|rise
summits-paraglider|Updraft|A blue paraglider rides the last light between two snowy peaks.|flug|glide
summits-falls|Mist|Water spills from a dark cliff into a narrow basin.|fall|pulse
flight-aerostat|Sounding balloon|A weather balloon carries a blue sensor pod above the clouds.|flug|lift
flight-sailplane|Thermals|A glider loops past the setting sun.|flug|track
flight-airship|Airship|An airship drifts above a bank of flat clouds.|flug|glide
flight-kite|High winds|A red kite with a blue tail dances above the dunes.|drachen|lift
flight-formation|Migration|Seven birds cross marshland and river channels in formation.|zug|glide
flight-beacon|Approach|A striped windsock overlooks a runway between two beacons.|wind|pulse
wilds-poppy|Poppy field|A scarlet poppy rises above ripening seed heads.|blumen|sway
wilds-sprout|Germination|A seedling emerges from a narrow crack in sunlit rock.|keim|sway
wilds-drift|Make a wish|Three dandelion seeds drift into the light.|wind|sway
wilds-bloom|Water lily|A dragonfly hovers over a red water lily.|libelle|glide
wilds-heron|Shallows|A heron waits in sunlit shallows.|licht|rise
wilds-reeds|Reed bed|A red moon reflects between the reeds of a still lake.|mond|rise
places-arch|Sun gate|A narrow staircase climbs through an arch into the setting sun.|weite|pulse
places-wind-farm|Onshore wind|Three turbines rise behind a rolling field.|abend|rise
places-timepiece|Sidereal time|A red astronomical clock rises over the rooftops.|uhr|pulse
places-antenna|Antenna|A lattice mast cuts across the low sun.|mast|pulse
places-tunnel|Tunnel vision|A rounded window frames a red sun and a long river valley.|fenster|soft
places-reservoir|Water tower|A water tower on slender legs rises over a cottage by the forest.|turm|soft
cosmos-phases|Lunation|Five lunar phases span a jagged skyline.|monde|lift
cosmos-pulsar|Pulsar|Two rays and curved field lines surround a red neutron star.|feld|pulse
cosmos-sail|Solar wind|A small craft spreads four triangular sails between two worlds.|sonde|glide
cosmos-libration|Lagrange point|A small probe hovers on the line between two celestial bodies.|sonde|wash
cosmos-black-hole|Accretion disc|Red light bends around a black hole.|licht|pulse
cosmos-orrery|Orrery|Three model planets move on tilted tracks.|modell|pulse
lines-signal|Radio waves|A blue satellite picks up radio waves above a red disc.|sterne|wink
lines-ascent|Ascent|An arrow rises over a red disc.|zentrum|lift
lines-waveform|Waveform|Waves ripple in front of two colourful worlds.|sterne|wink
lines-annulus|Ring road|Two orbits intersect a segmented ring.|zentrum|turn
lines-tracks|Changing tracks|Curved tracks pass in front of a red disc.|sterne|wink
lines-petal|Orbital flower|Curved orbits form petals around a red centre.|zentrum|turn
lines-stack|Strata|Three discs share one axis.|zentrum|lift
lines-beam|Light cone|A red disc casts a beam of light towards a blue star.|sterne|wink
lines-radiant|Meteor trails|Four meteors follow parallel tracks.|zentrum|glide
lines-prism|Ice crystal|A faceted crystal hovers in front of a red disc.|zentrum|turn
lines-docking|Docking|Three parallel flight paths meet staggered docking points.|sterne|wink
lines-shadow|Umbra|A dark disc leaves only a crescent of sunlight.|zentrum|wash
horizons-array|Telescope array|Two radio dishes scan the sky above a rocky desert.|abendsonne|rise
horizons-liftoff|Launch window|A space shuttle leaves the launch pad.|abgasstrahl|pulse
horizons-twins|Twin moons|Two moons rise above a sailing boat at dusk.|sonnensegler|sail
horizons-station|Space station|A circular station hangs above a blue planet.|shuttle|glide
horizons-viaduct|Viaduct|A red and white train crosses a mountain viaduct.|express|sail
horizons-biosphere|Biosphere|A glass dome protects a tropical garden.|sun|rise
horizons-archive|Cliff archive|Arched windows and cypresses line a terraced library.|mond|rise
horizons-lighthouse|Lighthouse|A striped lighthouse illuminates the cliff edge.|lichtstrahl|pulse
horizons-meteors|Meteor shower|A space traveller watches falling stars.|comet|track
horizons-rover|Polar expedition|A red research vehicle drives past towers of ice.|himmelskoerper|rise
horizons-port|Spaceport|Two small ships approach a coastal spaceport.|anflug|glide
horizons-eclipse|Eclipse|A small spaceship passes floating rocks during an eclipse.|scout|lift`.trim().split('\n')
const lookup={}
for(const row of rows){const [id,title,alt,layer,motion]=row.split('|');lookup[id]={title,alt,category:labels[id.split('-')[0]],layer,motion}}
module.exports=lookup

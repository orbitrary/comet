'use strict'

// The reflection and the orbital portrait share Comet's face. Use a fixed RGB
// for the suit so the panorama's theme palette cannot recolor it as sky or text.
const navy = 'rgb(16, 29, 51)'
const fur = '#808B9E'
const stripe = '#46536A'
const ivory = '#FFF4DF'
const mask = 'M52 108Q59 110 67 106L154 98Q157 104 171 104C171 127 148 146 115 147C80 148 57 133 52 108Z'
const portrait = `<g data-layer="portrait" stroke-linecap="round" stroke-linejoin="round">
  <path d="M51 64C51 40 56 13 63 10C70 6 90 18 105 31Q114 29 125 32C136 17 152 1 159 3C167 5 176 34 177 62Q185 63 191 59Q189 75 180 80Q188 82 195 78Q191 93 180 97Q186 99 192 97Q184 111 171 114L124 137L59 114Q44 112 36 99Q43 101 50 96Q38 93 33 79Q41 82 51 80Q41 75 38 61Q45 64 51 64Z" fill="${fur}" stroke="${navy}" stroke-width="5"/>
  <path d="M105 31L108 34M125 32L124 33" fill="none" stroke="${navy}" stroke-width="4.5"/>
  <path d="M142 34Q150 20 158 16Q165 26 166 43Q154 36 142 34Z" fill="${ivory}"/>
  <path d="M67 28Q67 22 71 26L78 33L87 32Q93 31 90 36L85 43L89 51Q91 56 86 55L77 52L71 59Q67 64 67 57L66 48L59 45Q55 42 60 39L67 36Z" fill="${ivory}" stroke="${stripe}" stroke-width="1.8"/>
  <path d="${mask}" fill="${navy}" stroke="${navy}" stroke-width="2.5"/>
  <path d="M63 92C65 74 82 62 101 66Q113 68 125 62C143 52 165 61 167 79C169 95 158 107 141 105C121 102 111 116 89 116Q60 117 63 92Z" fill="${ivory}" stroke="${navy}" stroke-width="4.5"/>
  <path d="M80 96C82 82 100 79 107 91Q110 96 105 94Q92 83 85 97Q80 100 80 96ZM131 89C135 74 151 71 158 84Q159 88 155 87Q144 77 136 89Q131 92 131 89Z" fill="${navy}"/>
  <path d="M76 128Q83 123 92 122M84 135Q89 130 96 127" fill="none" stroke="${ivory}" stroke-width="4.3"/>
</g>`

// Keep the fallback attributes visible in viewers without CSS variable support.
const illustration = `<style>
@supports (color: var(--orb-test)) {
[data-analemma] [data-stroke="text-primary"]{stroke:var(--orb-text-primary,var(--color-text-primary,#101D33))}
[data-analemma] [data-fill="text-primary"]{fill:var(--orb-text-primary,var(--color-text-primary,#101D33))}
[data-analemma] [data-fill="primary"]{fill:var(--orb-primary,var(--color-primary,#F33E2E))}
[data-analemma] [data-stroke="accent"]{stroke:var(--orb-accent,var(--color-accent,#1559E9))}
[data-analemma] [data-stroke="text-secondary"]{stroke:var(--orb-text-secondary,var(--color-text-secondary,#495974))}
[data-analemma] [data-fill="accent"]{fill:var(--orb-accent,var(--color-accent,#1559E9))}
}
</style>
<g data-analemma="">
  <g data-layer="bahn">
    <path d="M84 118C23 92 32 65 72 61Q86 59 102 62M229 88C255 98 282 112 277 127" fill="none" stroke="#101D33" data-stroke="text-primary" stroke-width="1.8" stroke-linecap="round"/>
    <circle cx="72" cy="61" r="4.6" fill="#101D33" data-fill="text-primary"/>
  </g>
  <g data-layer="zeichen">
    <g transform="translate(75 32) scale(.75)">
      <path d="${mask}" fill="none" stroke="${ivory}" stroke-linecap="round" stroke-width="6"/>
      <g data-layer="scarf">
        <path d="M1 132Q25 116 62 122L99 146Q45 141 8 157Q10 148 17 139Z" fill="#F33E2E" data-fill="primary"/>
      </g>
      ${portrait}
    </g>
    <path d="M132 154H188M146 164H174" fill="none" stroke="#1559E9" data-stroke="accent" stroke-width="5" stroke-linecap="round"/>
  </g>
  <g data-layer="satellit">
    <path d="M273 132Q268 137 257 139" fill="none" stroke="#495974" data-stroke="text-secondary" stroke-width="2.3" stroke-linecap="round" stroke-dasharray=".6 6"/>
    <circle cx="245" cy="139" r="9" fill="#1559E9" data-fill="accent"/>
  </g>
</g>
`

module.exports = {navy, fur, stripe, portrait, illustration}

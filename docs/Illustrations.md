# Illustrations

Each bundled drawing occupies a transparent 320 × 200 canvas with an orbital line and a small blue satellite. Most subjects are red. In [Analemma](../assets/illustrations/project/analemma.svg), Comet wears a red scarf above two ripples. The [illustration catalog](../dev/catalog/illustrations.json) lists searchable IDs, file paths and titles in English and German. See [Site artwork](Artwork.md) to add your own trusted SVGs without rebuilding the theme.

## Add an illustration to a page

On a standard page, select **Comet → Illustration** in Admin or put the ID in `orb.art`. The drawing appears above the article body.

~~~yaml
---
title: A guide to the night sky
orb:
  art: cosmos-saturn
---
~~~

If a drawing appears on a standard page but disappears when you change layouts, check where the new layout expects its ID. For example, a blog post reads `illustration` at the top level of the header.

| Page or module | Field | Placement |
| --- | --- | --- |
| Standard page | `orb.art` | Before the article |
| Blog post | `illustration` | Post listing and article header. A usable cover takes priority, and a hero replaces the article header picture. |
| Text module | `illustration` | Beside the text. Use `side: left` or `side: right`. |
| Gallery module | `illustration` on each `gallery` item | In the grid, with an optional `caption` |

For text and gallery modules, a valid local `image` takes priority. Use `alt` for a meaningful picture. Leave it empty for decoration.

## Browse the series

| Series | Example | ID |
| --- | --- | --- |
| Celestial objects | [Ringed planet](../assets/illustrations/cosmos/saturn.svg) | `cosmos-saturn` |
| Spaceflight | [Rocket launch](../assets/illustrations/flight/rocket.svg) | `flight-rocket` |
| Landscapes and routes | [Mountain ridge](../assets/illustrations/horizons/ridge.svg) | `horizons-ridge` |
| Image and sound | [Camera](../assets/illustrations/media/camera.svg) | `media-camera` |
| Software and technology | [Command line](../assets/illustrations/technology/terminal.svg) | `technology-terminal` |
| Knowledge and writing | [Notebook](../assets/illustrations/library/journal.svg) | `library-journal` |
| Communication | [Letter](../assets/illustrations/messages/envelope.svg) | `messages-envelope` |
| Access and protection | [Protected](../assets/illustrations/security/shield.svg) | `security-shield` |
| Creative studio | [Set square](../assets/illustrations/studio/ruler.svg) | `studio-ruler` |
| Planning and progress | [Milestone](../assets/illustrations/planning/flag.svg) | `planning-flag` |
| Nature and weather | [Rain](../assets/illustrations/nature/rain.svg) | `nature-rain` |
| Everyday life and leisure | [Coffee break](../assets/illustrations/everyday/coffee.svg) | `everyday-coffee` |
| Celestial names | [Pyxis](../assets/illustrations/project/azimuth.svg) | `project-azimuth` |
| After hours | [Arcade cabinet](../assets/illustrations/afterhours/controller.svg) | `afterhours-controller` |

The [celestial names](IDENTITIES.md) share their IDs with matching panoramas. For a state message or a mascot, use the separate [state and pose catalogs](States.md).

The illustration can interpret the name from a different angle. [Daphnis](../assets/illustrations/project/keyframe.svg) follows the rippled edge of a ring, while [Umbriel](../assets/illustrations/project/archive.svg) shows a watchful figure on a moon. Choose `project-keyframe` or `project-archive` respectively.

## Place an illustration in a template

Embed a trusted drawing in Twig to use the page palette. This example hides a decorative picture from assistive technology.

~~~twig
<div class="art-on-card" aria-hidden="true">
  {{ orb_svg('illustrations', 'project-azimuth')|raw }}
</div>
~~~

The cuts inside the main shape use the paper color. On a card, match that color to the surface behind it.

~~~css
.art-on-card {
  --orb-background-primary: var(--orb-background-secondary);
}
.art-on-card > svg {
  display: block;
  width: 100%;
  height: auto;
}
~~~

An external image uses its embedded light colors. When loading an SVG with an image element, set `alt` in the page language. For decoration, use `alt=""`. The catalog's `title` and `title_de` describe the subject. Replace a generic label with a specific description if the picture conveys additional information.

The cables in [Field telegraph cable](../assets/illustrations/messages/relay-spool.svg) use `--orb-accent` and pass behind the nearer mast. The center of [Black hole](../assets/illustrations/cosmos/black-hole.svg) stays dark even when a palette uses light text on its primary color. For a custom dark center, set `--orb-black-hole-core` on the surrounding element. It falls back to `--color-black-hole-core` and then `#0A1426`. The eclipse continues to use `--orb-on-primary`.

## Draw an illustration

Compare two drawings in the same series before sketching. Follow the [shape and color guidance](Comet-Designguide.md#small-illustrations) and use [the celestial objects source](../dev/illustrations/01-cosmos.cjs) as a structural example.

For a [hand-drawn orbit like Analemma's](Comet-Designguide.md#celestial-pairs), supply the complete set of layers and go straight to step 3. For a numbered orbit, follow all three steps.

1. Choose a numbered series file under [dev/illustrations/](../dev/illustrations/). Each entry contains a slug, English and German titles, orbit number 0–23, drawing, optional rotation and optional scale. A final placement object can set the subject's center (`x` and `y`, default 160 and 100) and the solid orbit (`path`) in canvas coordinates. Keep the orbit aligned with the waypoint and dotted trail.
2. Draw the subject in local coordinates on a 120 × 120 stage using [the shared primitives](../dev/illustrations/primitives.cjs). Keep the silhouette recognizable on its own. The [orbit renderer](../dev/illustrations/orbits.cjs) places the subject on the larger canvas.
3. Build from the Comet root. The first command updates changed drawings and the catalog. The second compares them without writing.

~~~sh
node dev/illustrations/build.cjs
node dev/illustrations/build.cjs --check
~~~

For a celestial pair, edit the shared source described in [Art direction](Comet-Designguide.md#celestial-pairs). After rebuilding the catalog, [export the translations](Comet-Designguide.md#export-the-translations) and clear the Grav cache.

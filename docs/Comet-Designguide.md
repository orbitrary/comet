# Art direction for Comet

For a site-specific drawing, use the guidance on [panoramas](#compose-a-panorama), [illustrations](#small-illustrations) or [Comet](#the-mascot), then [install the SVGs on your site](Artwork.md). The [source files and build commands](#edit-a-bundled-drawing) are for contributors changing the bundled collection.

A Comet panorama tells one short story. In [The narrows](../images/hero/tidal/strait-light.svg), a boat follows a path of reflected sunlight under a bridge. Both banks carry the deck. The reflection, the hull and the opening between the piers draw the eye along the same route. Changing the boat to a train would require redrawing the entire crossing.

Use that relationship as the starting point for every new composition. Build each scene individually. A different object on the same background, a palette change or extra stars do not give a scene its own identity.

## Study the collection

| Reference | What holds the picture together |
| --- | --- |
| [Beneath the swell](../images/hero/tidal/manta-dark.svg) | The wave is both the skyline and the roof of the underwater scene. Bubbles and glints of light place the ray beneath the surface. |
| [Harp on the cliff](../images/hero/summits/cliff-harp-light.svg) | The rock encloses the frame on three sides. A glint on the strings draws the eye into the recess. |
| [Greetings from an asteroid](../images/hero/anomalies/iris-dark.svg) | The visor reveals Comet's shoulders. A blue dot orbits the red planet without a line crossing the sky. |
| [Mountain pass](../images/hero/quiet/pass-light.svg) | The ridges give the trail a reason to bend toward the sunrise. |
| [Tides](../images/hero/quiet/tides-light.svg) | Three ripples carry the sun toward the viewer without filling the lake with detail. |
| [Against the current](../images/hero/coasts/kayak-dark.svg) | The banks and reflection narrow around the kayak. Its size makes the width of the channel apparent. |
| [Viaduct](../images/hero/horizons/viaduct-light.svg) | The ridge supports the rail line. The train makes the height of the crossing legible. |
| [Daphnis](../images/hero/project/keyframe-light.svg) | A small moon clears a lane through the rings. Their edges define its scale. |
| [Halimede](../images/hero/project/bridge-dark.svg) | A moon's path completes a stone arch above a stream of light. |

## Compose a panorama

1. **Write one sentence with a verb.** Identify a place, an action and the moment that makes their connection visible.
2. **Sketch the main division.** Draw the horizon, then the two largest shapes it separates. Check the reading direction in a small grayscale view. Reserve the area from (0, 0) to (580, 315) for the heading and introduction.
3. **Set points of contact.** Supports meet solid ground. A hull and its reflection share a waterline. Rays point back to a source. Use one perspective for the foreground, subject and horizon.
4. **Build depth.** Let one nearby shape hide a small part of a distant one where that makes spatial sense. Echo a useful curve, such as a wing under a wave. Leave enough open sky for the eye to rest.
5. **Remove decoration.** Hide stars, labels, textures and figures. Restore only details that explain scale, distance, direction or a visual joke.
6. **Balance day and night separately.** Keep the same subject and perspective. Adjust the surrounding values until important edges read in both modes. Concentrate the brightest contrast where the eye should land.

Use `viewBox="0 0 1200 440"`. Keep headings and introductions in HTML so they can wrap, translate and scale. The standard composition uses Space Grotesk for the heading and Nunito Sans for body text.

The [Comet palette](../dev/catalog/colors.json) leads with red and uses blue for smaller accents. Use the landscape colors from [brush.cjs](../dev/hero/brush.cjs). Preserve explicit SVG fill and stroke values for external images and print, plus the scoped CSS variables for inline use.

### Motion belongs to the scene

Give every panorama subtle, seamless motion in both brightness modes. Pick a detail the scene already explains. Let water glints drift, a star and its reflection brighten together, or a few bubbles rise. Keep the camera and text area still.

Assign the moving group a `data-layer` name and select an effect from [output.cjs](../dev/hero/output.cjs). Match the resting pose, direction and speed at the loop boundary. The built-in effects ease away from the original drawing and return to it. Watch the entire loop twice with the surrounding landscape visible. Inspect the turning point for clipping and the restart for jumps.

The default frame must stand on its own. Keep the scoped `.hero-motion` selector and the screen media query for `prefers-reduced-motion: no-preference`. The global `svg_motion` setting controls playback. Keep print, reduced motion and disabled motion still. Do not add a page override or public playback controls.

## Small illustrations

Compose each 320 × 200 illustration around a subject that reads at thumbnail size. Start with a solid red silhouette on the local 120 × 120 stage. Cut details into it using the surface color. Match the visual weight, rounded ends, spacing and level of detail of adjacent drawings in the [same series](Illustrations.md#browse-the-series).

The fine orbit (`bahn`) passes behind the subject (`zeichen`). The blue satellite (`satellit`) finishes the gesture. Choose an orbit that supports the direction of the subject. Hide the orbit and satellite to verify the silhouette, then restore both and check that their edges do not accidentally touch the subject. Compare the result on a card, in both modes and as an external SVG.

## The mascot

Comet is a ninja who believes he is better hidden than he is. A striped tail around a post or a paw just visible under a box is enough. Leave most panoramas free of the character. Keep the message, controls and status clear without the joke.

Use the same cool gray fur, cheek tufts, star on the ear, dark suit and red scarf in both brightness modes. Adjust the surrounding surface if the silhouette gets lost. Draw each [pose or state mascot](States.md) in one SVG. Make the resting frame work on its own before adding motion. A blink or a moving scarf should be enough to reward a second look.

## Edit a bundled drawing

For a drawing used on one site, follow [Site artwork](Artwork.md). Grav discovers trusted SVGs after a cache clear. You can skip the Node.js tools below.

Run the following commands from the Comet repository root. The artwork tools use Node.js built-in modules. Find the ID in [hero.json](../dev/catalog/hero.json), inspect both SVGs and locate the matching drawing source before editing. Keep its ID, output paths and English and German descriptions in sync.

| Family | Source |
| --- | --- |
| Layered drawings and complete compositions | [plates/](../dev/hero/plates/), one `.art` file per participating family |
| Anomalies | [anomalies/](../dev/hero/anomalies/), one numbered file per scene |
| Individually registered scenes | [scenes/](../dev/hero/scenes/), one file per slug inside its family folder |
| Bridge and manta studies | [tidal.cjs](../dev/hero/tidal.cjs) |
| Quiet scenes, orbits and horizons | [classics/](../dev/hero/classics/) |
| Coasts, summits, flight, wildlife, structures and celestial mechanics | [Family files](../dev/hero/) such as [coasts.cjs](../dev/hero/coasts.cjs). English metadata and motion settings are in [captions.cjs](../dev/hero/captions.cjs). |
| Habitats, districts, routes and deep sky | [frontier.cjs](../dev/hero/frontier.cjs) |
| Named celestial scenes | [Identity sources](../dev/identities/) |

### Find the active geometry

Follow the catalog path and drop the brightness suffix. For `images/hero/tidal/strait-light.svg`, start with `[strait cobalt wash]` in [tidal.art](../dev/hero/plates/tidal.art). The header gives the slug, landscape palette and motion preset. The [compositor](../dev/hero/plates/compose.cjs) reads the marks in order on a 600 × 220 grid. The builder doubles the coordinates and supplies the sky.

| Mark | Meaning |
| --- | --- |
| `=0:5`, `=6`, `=7:` | Keep layers 0 through 4, layer 6 alone, or all layers from 7 onwards. Count complete shapes and groups in the registered drawing, excluding the sky. Optional numbers give x and y offsets, scale and rotation. |
| `r466 105 53`, `rM400 80L460 100L420 130Z` | Draw a circle or a filled path in the primary color. A width before `M` draws a stroke. See [ink.cjs](../dev/hero/plates/ink.cjs) for colors and primitives. |
| `@arc c 460.5 107.5 37 184 234 1.65` | Call a [drawing helper](../dev/hero/plates/motifs.cjs) with colors or numbers. |
| `?`, `!`, `~` | Restrict a mark to day or night, or animate it with the preset in the header. Join marks with `&` to move them together. Separate commands with a newline or vertical bar. |

A section without `=` supplies the whole scene. For example, the [cliff harp registration](../dev/hero/scenes/summits/cliff-harp.cjs) supplies the captions and [summits.art](../dev/hero/plates/summits.art) draws the harp. A scene without a matching section uses its registered geometry. Keep the order of retained layers stable when editing a base drawing.

For **Anomalies**, the [registration code](../dev/hero/anomalies/index.cjs) reads the two-digit file prefix for order and the rest of the filename for the slug. [01-iris.cjs](../dev/hero/anomalies/01-iris.cjs) supplies both languages, the palette, the drawing and independent animation tracks. Keep the slug stable when reordering scenes. Each track targets a distinct layer with a named action or a CSS effect and a duration in seconds. Keep fixed transforms on a surrounding group.

### Export a panorama

For an existing scene, replace `tidal-strait` with its ID. The first command updates just the two drawings and their catalog entry. The other two commands verify the result.

~~~sh
node dev/hero/build.cjs --only tidal-strait
node dev/hero/build.cjs --only tidal-strait --check
node dev/hero/check.cjs
~~~

To publish a new scene, register it in its family. In [frontier.cjs](../dev/hero/frontier.cjs), use `habitat`, `district`, `route` or `beyond`. The family and slug determine the published ID and file paths. For example, `route('camp', …)` produces `route-camp` wherever it appears in the list. Keep both parts stable when reordering drawings or revising labels.

Run `node dev/hero/build.cjs` without `--only`, then [export the translations](#export-the-translations). Review the diff for unexpected changes to unrelated scenes.

## Celestial pairs

Each [celestial name](IDENTITIES.md) connects a panorama to a smaller illustration. Both images should work alone. In [Pyxis](../images/hero/project/azimuth-light.svg) a star lines up with a channel. The [smaller illustration](../assets/illustrations/project/azimuth.svg) turns that direction into a compass needle. Preserve the idea even when the viewpoint changes. Keep project descriptions, names and badge frames out of the drawings.

For individual scenes such as Antlia, keep the name, category and bilingual description in [identities/outer.cjs](../dev/identities/outer.cjs). Use the same short ID for the [panorama filename](../dev/hero/scenes/project/antlia.cjs) and the [illustration key](../dev/illustrations/outer.cjs). The builders add the `project-` prefix.

The [Analemma reflection](../dev/hero/scenes/project/analemma.cjs) and illustration share [Comet's portrait](../dev/identities/analemma.cjs). The orbit leaves a gap for the scarf and cheek tufts. For a hand-drawn orbit, use `'custom'` in place of the orbit number and supply the `bahn`, `zeichen` and `satellit` layers on the full 320 × 200 canvas. The builder supplies the outer SVG and its accessible name.

For pairs in [names.txt](../dev/identities/names.txt), keep the name, category and order there. The five series under [dev/identities/](../dev/identities/) supply the bilingual descriptions. A short entry contains the slug and both descriptions, with geometry in [project.art](../dev/hero/plates/project.art). Full-size scenes carry their own colors, motion and geometry. [Asterism](../dev/identities/apogee.cjs) keeps its original illustration with the scene.

The [illustration builder](../dev/illustrations/13-project.cjs) matches each name to its drawing by slug. For Pyxis, find `azimuth` in the [captions](../dev/identities/bearing.cjs), [panorama](../dev/hero/plates/project.art) and [illustration](../dev/illustrations/project/bearing.cjs). The [sign helper](../dev/illustrations/project/pen.cjs) accepts a numbered orbit, a path on the 320 × 200 canvas and a subject drawn at 120 × 120. Rebuild both drawings before updating the index. The index builder also writes the linked Markdown table.

~~~sh
node dev/hero/build.cjs --only project-azimuth
node dev/illustrations/build.cjs
node dev/identities/build.cjs
node dev/hero/check.cjs
node dev/illustrations/build.cjs --check
node dev/identities/build.cjs --check
~~~

## Export the translations

The collection builders export the drawings and write bilingual JSON records to [the source catalogs](../dev/catalog/). They leave manually added files at other paths alone. Only drawings maintained in the source files enter these exports.

After rebuilding a collection, run the following from the Comet root with Aurora installed alongside it. The first command exports the catalog text to `languages/artwork/en.yaml` and `languages/artwork/de.yaml` for Grav. The second compares the results without writing. A project illustration and identity can share the panorama title. The identity description comes from the panorama's alternative text.

~~~sh
node ../aurora/dev/system/artwork.cjs --child
node ../aurora/dev/system/artwork.cjs --child --check
~~~

Run `npm run build` and `npm run build:child` from the sibling Aurora checkout after regenerating bundled artwork. Review both stylesheets because the builds scan catalog text.

To rebuild all bundled collections, translations, CSS imports and editor fields together, run `node ../aurora/dev/system/generate.cjs --child`. Use `node ../aurora/dev/system/blueprints.cjs --child` on its own for changes to the field schema. Edit shared labels in Aurora’s `languages/editor/` directory. Translation changes need no blueprint export. Grav supplies the artwork options dynamically. Clear its cache after installing the changes.

## Check the exports and editor

From the Comet root, run `node ../aurora/dev/tests/exports.cjs --child`. This rebuilds in a temporary directory, compares the results and checks that manual additions survive. It also checks that the state builder works in a standalone checkout.

Use a clean Grav installation with both themes and no local artwork or translation overrides. Replace `/path/to/grav` with its root to compare the drawings and translations against the source catalogs and check the editor fields.

~~~sh
php ../aurora/dev/tests/artwork.php /path/to/grav --child
php ../aurora/dev/tests/blueprints.php /path/to/grav --child
~~~

Then select a project in **Panorama** and **Illustration** on a standard page in Admin. Save, reopen and check both IDs, the English and German labels and the rendered artwork.

When two drawings have the same ID, verify both in a Twig template. With Comet active and no site override, `orb_svg('illustrations', 'flight-space-elevator')` selects Comet’s drawing. Use `orb_svg('aurora:illustrations', 'flight-space-elevator')` to select Aurora’s drawing explicitly.

## Review before publishing

- Compare the picture with two neighboring thumbnails at about 300 × 110 px. Look for distinct horizons, silhouettes and focal points even without color.
- Check the page at desktop width and 390 px with a two-line heading and a longer translation. View both the light and dark drawings.
- Inspect supports, shadows, reflections and overlaps at full size. If an unrelated subject could take the same place without changing the environment, revise the composition.
- Test the still frame, the loop boundary, reduced motion and print. Check both drawings of a celestial pair. Render each mascot with motion enabled and disabled.

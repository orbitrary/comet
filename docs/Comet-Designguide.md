# Art direction for Comet

A Comet panorama tells one short story. In [The narrows](../assets/hero/tidal/strait-light.svg), a boat follows a path of reflected sunlight under a bridge. Both banks carry the deck. The reflection, the hull and the opening between the piers draw the eye along the same route. Changing the boat to a train would require redrawing the entire crossing.

Use that relationship as the starting point for every new composition. Build each scene individually. A different object on the same background, a palette change or extra stars do not give a scene its own identity.

## Study the collection

| Reference | What holds the picture together |
| --- | --- |
| [Beneath the swell](../assets/hero/tidal/manta-dark.svg) | The wave is both the skyline and the roof of the underwater scene. Broken light places the ray beneath the surface. Only the bubbles move. |
| [Mountain pass](../assets/hero/quiet/pass-light.svg) | The ridges give the trail a reason to bend toward the sunrise. |
| [Tides](../assets/hero/quiet/tides-light.svg) | Three ripples carry the sun toward the viewer without filling the lake with detail. |
| [Against the current](../assets/hero/coasts/kayak-dark.svg) | The banks and reflection narrow around the kayak. Its size makes the width of the channel apparent. |
| [Viaduct](../assets/hero/horizons/viaduct-light.svg) | The ridge supports the rail line. The train makes the height of the crossing legible. |
| [Daphnis](../assets/hero/project/keyframe-light.svg) | A small moon clears a lane through the rings. Their edges define its scale. |
| [Halimede](../assets/hero/project/bridge-dark.svg) | A moon's path completes a stone arch above a stream of light. |

## Compose a panorama

1. **Write one sentence with a verb.** Identify a place, an action and the moment that makes their connection visible.
2. **Sketch the main division.** Draw the horizon, then the two largest shapes it separates. Check the reading direction in a small grayscale view. Reserve the area from (0, 0) to (580, 315) for the heading and introduction.
3. **Set points of contact.** Supports meet solid ground. A hull and its reflection share a waterline. Rays point back to a source. Use one perspective for the foreground, subject and horizon.
4. **Build depth.** Let one nearby shape hide a small part of a distant one where that makes spatial sense. Echo a useful curve, such as a wing under a wave. Leave enough open sky for the eye to rest.
5. **Remove decoration.** Hide stars, labels, textures and figures. Restore only details that explain scale, distance, direction or a visual joke.
6. **Balance day and night separately.** Keep the same subject and perspective. Adjust the surrounding values until important edges read in both modes. Concentrate the brightest contrast where the eye should land.

Use `viewBox="0 0 1200 440"`. Keep headings and introductions in HTML so they can wrap, translate and scale. The standard composition uses Space Grotesk for the heading and Nunito Sans for body text.

The [Comet palette](../catalog/colors.json) leads with red and uses blue for smaller accents. Use the landscape colors from [brush.cjs](../tools/hero/brush.cjs). Preserve explicit SVG fill and stroke values for external images and print, plus the scoped CSS variables for inline use.

### Motion belongs to the scene

Give **every new panorama** one subtle, seamless loop in both brightness modes. Pick a detail the scene already explains. Let water glints drift, a star and its reflection brighten together, or a few bubbles rise. Keep the camera and text area still.

Assign the moving group a `data-layer` name and select an effect from [output.cjs](../tools/hero/output.cjs). Match the resting pose, direction and speed at the loop boundary. The built-in effects ease away from the original drawing and return to it. Watch the entire loop twice with the surrounding landscape visible. Inspect the turning point for clipping and the restart for jumps.

The default frame must stand on its own. Keep the scoped `.hero-motion` selector and the screen media query for `prefers-reduced-motion: no-preference`. The global `svg_motion` setting controls playback. Keep print, reduced motion and disabled motion still. Do not add a page override or public playback controls.

## Small illustrations

Compose each 320 × 200 illustration around a subject that reads at thumbnail size. Start with a solid red silhouette on the local 120 × 120 stage. Cut details into it using the surface color. Match the visual weight, rounded ends, spacing and level of detail of adjacent drawings in the [same series](Illustrations.md#browse-the-series).

The fine orbit (`bahn`) passes behind the subject (`zeichen`). The blue satellite (`satellit`) finishes the gesture. Choose an orbit that supports the direction of the subject. Hide the orbit and satellite to verify the silhouette, then restore both and check that their edges do not accidentally touch the subject. Compare the result on a card, in both modes and as an external SVG.

## The mascot

Comet is a ninja who believes he is better hidden than he is. A striped tail around a post or a paw just visible under a box is enough. Leave most panoramas free of the character. Keep the message, controls and status clear without the joke.

Use the same cool gray fur, cheek tufts, star on the ear, dark suit and red scarf in both brightness modes. Adjust the surrounding surface if the silhouette gets lost. Supply a still drawing and an animated counterpart for each [pose or state](States.md). A blink or a moving scarf should be enough to reward a second look.

## Edit a drawing

Run the following commands from the Comet repository root. The artwork tools use Node.js built-in modules. Find the ID in [hero.json](../catalog/hero.json), inspect both SVGs and locate the matching drawing source before editing. Keep its ID, output paths and English and German descriptions in sync.

| Family | Source |
| --- | --- |
| Bridge and manta studies | [tidal.cjs](../tools/hero/tidal.cjs) |
| Quiet scenes, orbits and horizons | [classics/](../tools/hero/classics/) |
| Coasts, summits, flight, wildlife, structures and celestial mechanics | [Family files](../tools/hero/) such as [coasts.cjs](../tools/hero/coasts.cjs). English metadata and motion settings are in [legacy.cjs](../tools/hero/legacy.cjs). |
| Habitats, districts, routes and deep sky | [frontier.cjs](../tools/hero/frontier.cjs) |
| Named celestial scenes | [Identity sources](../tools/identities/) |

For an existing scene, replace `tidal-strait` with its ID. The first command updates just the two drawings and their catalog entry. The other two commands verify the result.

~~~sh
node tools/hero/build.cjs --only tidal-strait
node tools/hero/build.cjs --only tidal-strait --check
node tools/hero/check.cjs
~~~

For a new ID, register the drawing in its family and check how [build.cjs](../tools/hero/build.cjs) assigns categories. Run `node tools/hero/build.cjs` without `--only` to include it in the catalog. This exports the authored sources. Review the diff for unexpected changes to unrelated scenes.

## Celestial pairs

Each [celestial name](IDENTITIES.md) connects a panorama to a smaller illustration. Both images should work alone. In [Pyxis](../assets/hero/project/azimuth-light.svg) a star lines up with a channel. The [smaller illustration](../assets/illustrations/project/azimuth.svg) turns that direction into a compass needle. Preserve the idea even when the viewpoint changes. Keep project descriptions, names and badge frames out of the drawings.

Use [names.txt](../tools/identities/names.txt) for labels and the matching file in [tools/identities/](../tools/identities/) for both drawings. The five source files are `bearing.cjs`, `spectra.cjs`, `seeds.cjs`, `voyage.cjs` and `apogee.cjs`. The [drawing helpers](../tools/identities/studio.cjs) interpret the colors and coordinates. Prefix the moving parts with `~`.

For example, edit the `azimuth` entry in [bearing.cjs](../tools/identities/bearing.cjs) to work on Pyxis. Rebuild both drawings before updating the index. The index builder also writes the linked Markdown table.

~~~sh
node tools/hero/build.cjs --only project-azimuth
node tools/illustrations/build.cjs
node tools/identities/build.cjs
node tools/hero/check.cjs
node tools/illustrations/build.cjs --check
node tools/identities/build.cjs --check
~~~

## Refresh editor choices

When an editor-facing ID or label changes, use the blueprint tool from the installed Aurora dependency. Run these commands from Comet with both themes in the same Grav themes directory. The `--child` option targets Comet.

~~~sh
node ../aurora/tools/system/blueprints.cjs --child
node ../aurora/tools/system/blueprints.cjs --child --check
~~~

## Review before publishing

- Compare the picture with two neighboring thumbnails at about 300 × 110 px. Look for distinct horizons, silhouettes and focal points even without color.
- Check the page at desktop width and 390 px with a two-line heading and a longer translation. View both the light and dark drawings.
- Inspect supports, shadows, reflections and overlaps at full size. If an unrelated subject could take the same place without changing the environment, revise the composition.
- Test the still frame, the loop boundary, reduced motion and print. Check both drawings of a celestial pair and both forms of a mascot pose.

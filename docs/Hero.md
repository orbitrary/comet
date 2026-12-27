# Panoramas

You can add a panorama to a standard page, blog, post, modular page or hero module. The [panorama catalog](../dev/catalog/hero.json) lists the bundled light and dark drawings. The page switches between them automatically. To add a trusted pair without a Node.js build, follow [Site artwork](Artwork.md).

## Add a panorama

On a standard page, choose **Comet → Panorama** in Admin or put the ID in `hero.art`. Keep `hero` at the top level of the page header. Use this example in `default.md` and replace `/observations` with a route on your site.

~~~yaml
---
title: Below the surface
hero:
  art: tidal-manta
  kicker: Field notes
  body: A closer look at the reef after sunset.
  action: See all observations
  url: /observations
---
~~~

The heading uses the page title unless you supply `hero.title`. A button needs both `action` and `url`.

| Setting | Result |
| --- | --- |
| `hero.art: quiet-orbit` | Display a named scene. Use the same ID in either brightness mode. |
| `hero.art: -off` | Hide the entire banner, including its text. |
| `hero.art: -text` | Show the heading and any introductory text without a picture. |
| `hero.art: -media` | Use the file in `hero.image` from the current page. If it is unavailable, the banner displays text only. |
| No explicit selection | On the home page, `home_hero` supplies the scene when configured. A banner requested by a heading, introduction or eyebrow falls back to `default_art` when no scene resolves. |

### Why is my home panorama missing?

On a standard home page, check the page’s **Panorama** field first. Clear an explicit choice, including `-off`, to use **Themes → Comet → Identity → Home panorama**. A page with no banner fields and no home panorama shows the article alone. **Default panorama** supplies a fallback for an existing banner. It cannot turn one on by itself.

### Use a page image

Upload the file to the page and use its filename, including the extension. Set `alt` to an empty string for a decorative image. This example conveys information in the picture.

~~~yaml
hero:
  art: -media
  image: crossing.webp
  alt: The eastern path closes at the bridge. The western ramp remains open.
~~~

Page images are rendered with an image element. The site cannot control the internal motion of files loaded this way. Choose a still image when the site must be able to disable movement.

## Pick a composition

| Scene | Light | Dark | Good fit |
| --- | --- | --- | --- |
| `quiet-tides` | [Lake](../images/hero/quiet/tides-light.svg) | [Lake](../images/hero/quiet/tides-dark.svg) | A short introduction with ample open space |
| `summits-cliff-harp` | [Harp](../images/hero/summits/cliff-harp-light.svg) | [Harp](../images/hero/summits/cliff-harp-dark.svg) | Glints on the strings of a harp set into the cliff |
| `district-tram` | [Crash site](../images/hero/district/tram-light.svg) | [Crash site](../images/hero/district/tram-dark.svg) | A winding trail leading to a wreck on the mountainside |
| `tidal-strait` | [Bridge](../images/hero/tidal/strait-light.svg) | [Bridge](../images/hero/tidal/strait-dark.svg) | A crossing or a change of perspective |
| `tidal-manta` | [Manta](../images/hero/tidal/manta-light.svg) | [Manta](../images/hero/tidal/manta-dark.svg) | A strong diagonal beneath the heading |
| `project-azimuth` | [Pyxis](../images/hero/project/azimuth-light.svg) | [Pyxis](../images/hero/project/azimuth-dark.svg) | A scene with a [matching illustration](IDENTITIES.md) |
| `anomalies-iris` | [Asteroid](../images/hero/anomalies/iris-light.svg) | [Asteroid](../images/hero/anomalies/iris-dark.svg) | A welcome from Comet in a spacesuit |
| `anomalies-curtains` | [Polar folds](../images/hero/anomalies/curtains-light.svg) | [Polar folds](../images/hero/anomalies/curtains-dark.svg) | Curtains of light reflected in a fjord |
| `anomalies-resonance` | [Ember nebula](../images/hero/anomalies/resonance-light.svg) | [Ember nebula](../images/hero/anomalies/resonance-dark.svg) | A star nursery framed by clouds of dust |

The **Anomalies** category contains 18 scenes inspired by Aurora's abstract space landscapes. Select them in the Comet panorama picker or set `hero.art` to an `anomalies-` ID. Existing pages that used **Down the avenue** now show **Crash site** under the same ID, `district-tram`.

Keep the heading in HTML. The 1200 × 440 drawings leave the upper left area through (580, 315) quiet. For a custom narrow layout, keep the subject on the right in view or move the heading above the drawing. Center cropping can place the focal point behind the text.

## Motion and custom templates

Each panorama includes a subtle loop that plays by default. To disable it, turn off **Themes → Comet → Identity → Enable SVG animations** or set `svg_motion: false` in `user/config/themes/comet.yaml`. Reduced motion keeps the drawing still. The print layout hides the decorative panorama and retains the heading and text.

Use the built-in hero partial for the complete banner. For a custom decorative placement inside a theme template, keep both variants together.

~~~twig
<div aria-hidden="true">
  <div class="orb-day">{{ orb_svg('hero', 'tidal-strait')|raw }}</div>
  <div class="orb-night">{{ orb_svg('hero', 'tidal-strait', 'dark')|raw }}</div>
</div>
~~~

The helper looks for a complete pair in the site's trusted artwork first, then in Comet and finally in Aurora. To select a parent drawing explicitly, use `orb_svg('aurora:hero', 'veil-lagoon')`. Use the raw filter only with the trusted artwork helper. Uploaded files belong in page media.

Outside Grav, `path` and `dark` in the catalog are relative to the Comet directory. An external image uses the embedded fallback colors and stays still. To animate a trusted inline panorama, add `hero-motion` to an ancestor and preserve the SVG stylesheet and data attributes. The stylesheet respects reduced motion and print. Describe informative images in the page language using `alt` or `alt_de` as a starting point.

For drawing sources, single-scene exports and loop checks, see [Art direction](Comet-Designguide.md).

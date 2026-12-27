# Add a project identity

Want to use an existing drawing? Pick a [celestial name](IDENTITIES.md) and select the same ID in both **Panorama** and **Illustration** on a standard page. For your own design, give the two panoramas and the illustration the same base name. The two fields then share an ID and you can use either drawing independently.

Only place files you trust under `user/artwork/`. Aurora inserts these SVGs directly into the page without sanitising them. For an image uploaded by a page editor, use [page media](Hero.md#use-a-page-image) instead.

## Add three SVGs to a site

Place these files under the Grav root. Replace `probe` in all three paths with one lower-case slug. Use letters from a to z, digits and single hyphens between words.

~~~text
user/artwork/assets/hero/project/probe-light.svg
user/artwork/assets/hero/project/probe-dark.svg
user/artwork/assets/illustrations/project/probe.svg
~~~

Run `php bin/grav clearcache` from the Grav root. Reload the page editor. In the **Comet** tab of a standard page, choose **Probe · project-probe** for **Panorama** and **Illustration**. Save, reopen and switch between light and dark mode on the site. If you edit the Markdown file directly, merge these fields into the page header.

~~~yaml
hero:
  art: project-probe
orb:
  art: project-probe
~~~

Keep site panoramas under `user/artwork/assets/hero/` even though the theme stores its own panoramas under `images/hero/`. The site folder survives theme updates. See [Art direction](Comet-Designguide.md) for sizing and animation rules.

## Give the project a display name

Merge this optional entry into `user/languages/en.yaml`.

~~~yaml
ORB_ART:
  SITE:
    HERO:
      PROJECT_PROBE:
        TITLE: Northern passage
        ALT: A sailboat crosses the channel between snowy peaks.
    ILLUSTRATIONS:
      PROJECT_PROBE:
        ALT: A sail beneath three stars.
    IDENTITIES:
      PROJECT_PROBE:
        CATEGORY: Constellation
~~~

The illustration and identity inherit the panorama title. The identity's `DESCRIPTION` defaults to the panorama's `ALT`. Keep the ID unchanged. In `user/languages/de.yaml`, for example, translate just the title.

~~~yaml
ORB_ART:
  SITE:
    HERO:
      PROJECT_PROBE:
        TITLE: Nordpassage
~~~

Clear the cache after changes. Use `COMET` instead of `SITE` for bundled Comet artwork, or `AURORA` for parent artwork and shared state messages. Use uppercase IDs with underscores in place of hyphens. Other languages use the same structure in the corresponding Grav language file. The editor language can differ from the page language. Missing fields fall back to the primary language and English. Untranslated names use the slug. Use `ALT: ''` for decoration.

## Resolve artwork

If the wrong picture appears, check the exact ID, its folder and both filenames. For `project-probe`, a missing `probe-dark.svg` prevents the entire site panorama from appearing. Clear the cache after fixing the files. A complete bundled pair with the same ID can otherwise hide the problem.

- Site files take precedence over Comet, then Aurora. For example, `orb_svg('aurora:hero', 'veil-lagoon')` always selects the parent. Only complete panorama pairs count. The first complete match in sorted path order wins within a root. Keep all three files together for `orb_entry('identities', 'project-probe')`.
- Grav caches the file index. Clear it after removing drawings too. Saved pages keep their IDs. If a panorama disappears the site uses its default. Missing illustrations are omitted.
- A [state](States.md) uses `assets/illustrations/comet-states/<id>.svg` or the generic `assets/illustrations/states/<id>.svg`. To offer the mascot as well, add `assets/comet/states/<id>.svg` in the same root. The neutral illustration works on its own.
- Save one SVG per pose in `user/artwork/assets/comet/poses/<id>.svg`. For example, `code.svg` supplies `orb_svg('poses', 'code')`. Both poses and mascots use the same drawing with motion enabled or disabled. Check the resting frame, reduced motion and print.
- Comet declares these paths in [src/Comet.php](../src/Comet.php). Aurora supplies the common discovery and rendering rules. The palette picker uses the compiled light and dark rules in Comet's stylesheet.

## Work on the bundled collection

For bundled artwork, follow the [source and export workflow](Comet-Designguide.md#export-the-translations). The [source identity catalogue](../dev/catalog/identities.json) and [linked index](IDENTITIES.md) describe the authored collection. Site additions stay outside these exports. From the Comet directory, check the generated files with `node ../aurora/dev/system/generate.cjs --child --check`. Use `node ../aurora/dev/tests/exports.cjs --child` to reproduce them in a temporary directory.

Comet maintains its own version and parent dependency in [blueprints.yaml](../blueprints.yaml). Grav loads [the generated settings form](../blueprints/settings.yaml) through `extends@`. Run `node ../aurora/dev/system/blueprints.cjs --child` after a schema change. This also exports the [page and module forms](../blueprints/pages/) and leaves the manifest alone.

[Back to Comet](../README.md)

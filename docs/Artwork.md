# Add a project identity

Install matching revisions of Aurora and Comet together. Aurora provides the editor and discovers trusted artwork. Comet adds its own drawings, palettes, names and mascot directories.

## Add three SVGs to a site

Place these files under the Grav root. Replace `probe` in all three paths with one lower-case slug. Use letters from a to z, digits and single hyphens between words.

~~~text
user/artwork/assets/hero/project/probe-light.svg
user/artwork/assets/hero/project/probe-dark.svg
user/artwork/assets/illustrations/project/probe.svg
~~~

Run `php bin/grav clearcache` from the Grav root. Reload the page editor. In the **Comet** tab of a standard page, choose **Probe · project-probe** for **Panorama** and **Illustration**. Save, reopen and switch between light and dark mode on the site. No Node.js build, catalogue, blueprint or translation change is required.

~~~yaml
hero:
  art: project-probe
orb:
  art: project-probe
~~~

Keep this folder under deployment control. Files are inlined as trusted SVG markup without sanitisation. A file uploaded through the editor belongs in page media. The site folder survives theme updates. See [Art direction](Comet-Designguide.md) for sizing and animation rules.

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

- Site files take precedence over Comet, then Aurora. For example, `orb_svg('aurora:hero', 'veil-lagoon')` always selects the parent. Only complete pairs count. The first complete match in sorted path order wins within a root. Keep all three files together for `orb_entry('identities', 'project-probe')`.
- Grav caches the file index. Clear it after removing drawings too. Saved pages keep their IDs. If a panorama disappears the site uses its default. Missing illustrations are omitted.
- A [state](States.md) uses `assets/illustrations/comet-states/<id>.svg` or the generic `assets/illustrations/states/<id>.svg`. A mascot needs both `assets/comet/states/<id>.svg` and `assets/comet/static/<id>.svg` in the same root. Without both, the neutral illustration remains available.
- Poses use matching names in `assets/comet/poses/Animiert/` and `assets/comet/poses/Statisch/`. For example, both copies of `Comet-Code.svg` supply `orb_svg('poses', 'code')`. The global motion switch chooses the still or loop. Check reduced motion and print.
- Comet declares these paths in [comet.php](../comet.php). Aurora supplies the common pairing and rendering rules. The palette picker uses the compiled light and dark rules in Comet's stylesheet.

For bundled artwork, follow the [source and export workflow](Comet-Designguide.md#export-the-translations). The [public identity catalogue](../catalog/identities.json) and [linked index](IDENTITIES.md) describe the authored collection. Site additions stay outside these exports. From the Comet directory, check the generated files with `node ../aurora/tools/system/generate.cjs --child --check`. Use `node ../aurora/tools/tests/exports.cjs --child` to reproduce them in a temporary directory.

Comet maintains its own version and parent dependency in [blueprints.yaml](../blueprints.yaml). Grav loads [the generated settings form](../forms/settings.yaml) through `extends@`. Run `node ../aurora/tools/system/blueprints.cjs --child` after a schema change. The generator leaves the manifest alone.

[Back to Comet](../README.md)

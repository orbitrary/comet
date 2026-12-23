# Working on Comet

Comet is a Grav 2.x child theme. It brings the Orbitrary identity to a site running [Aurora](https://github.com/orbitrary/aurora). This repository owns the child. It can be checked out and its artwork edited independently. The [installation guide](README.md) explains the parent dependency.

## Keep the boundary clear

- `comet.php` extends Aurora and selects the local brand and artwork. `comet.yaml` sets child defaults and the theme stream order. The parent supplies the templates, Twig helpers, plugin integrations, fonts, icons and Alpine CSP. Keep shared behaviour there. Do not copy the parent or change another checkout as part of a Comet edit.
- Keep the runtime local. Use existing palette roles and maintain English and German editor labels with stable IDs. Write user guides in English with repository-relative links. Update [LICENSE](LICENSE) when distributing new dependencies.
- For changed editor choices, use `node ../aurora/tools/system/blueprints.cjs --child` from this root with the installed parent next to Comet. Append `--check` to verify. Use `node ../aurora/tools/system/child.cjs` only to refresh the CSS import list. Compile CSS from the Grav root with `php bin/plugin tailwind4 compile comet`.

## Draw for the collection

Read the [art direction guide](docs/Comet-Designguide.md). Compare `tidal-strait` and `tidal-manta` before drawing. Design the whole scene individually with a clear relationship between subject, horizon and light. Leave room for live text. Match neighbouring illustrations in silhouette, orbit weight and scale. Preserve the orbit O, warm red and blue accent. Keep celestial pairs free of product labels.

Every panorama needs day and night artwork and a subtle seamless loop. Respect the inherited `svg_motion` setting, reduced motion and print. Comet hides in small details. Keep the same cool grey fur, ear marking, dark suit and red scarf in both modes. Each new pose needs still and animated files.

## Verify the change

- Edit the sources under `tools/`. Export an existing pair with `node tools/hero/build.cjs --only tidal-strait` using its actual ID. Run `node tools/hero/check.cjs` and `node tools/identities/build.cjs --check`. With Aurora installed, run `node ../aurora/tools/system/check.cjs --child` and `php ../aurora/tools/tests/motion.php --child`. Compare both modes, narrow crops and the loop boundary.
- If `../testing-instance/` is available, verify both themes under `user/themes/` and check that Comet is active. From the Grav root run `php bin/grav clearcache` and `symfony serve`. Use the printed URL. Keep test content and configuration outside this repository. Restore temporary changes and stop only a server you started.

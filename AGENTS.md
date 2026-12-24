# Working on Comet

Comet is a Grav 2.x child theme. It brings the Orbitrary identity to a site running [Aurora](https://github.com/orbitrary/aurora). This repository owns the child. It can be checked out and its artwork edited independently. The [installation guide](README.md) explains the parent dependency.

## Keep the boundary clear

- `comet.php` loads the parent. `src/Comet.php` extends Aurora and selects the local brand and artwork. `tools/aurora.json` supplies the child build profile. `comet.yaml` sets child defaults and the theme stream order. The parent supplies the templates, Twig helpers, plugin integrations, fonts, icons and Alpine CSP. Keep shared behaviour there. Do not copy the parent or change another checkout as part of a Comet edit.
- Keep the four fixed Orbitrary profile pictures in `assets/profiles/`. Avatar generation, face drawings and generated samples belong to the separate Avatars project. Keep the theme and offline atlas independent of it.
- Use Aurora’s visibility settings and Twig blocks for layout changes. Keep shared scripts and local WOFF2 fonts in Aurora. Leave TTF files out of Comet.
- Keep the runtime local. Use existing palette roles and maintain English and German editor labels with stable IDs. Write user guides in English with repository-relative links. Update [LICENSE](LICENSE) when distributing new dependencies.
- Keep the package metadata and dependency versions in this repository’s `blueprints.yaml`. Grav loads the generated form from `forms/settings.yaml` via `extends@`. Keep the generator independent of the manifest.
- Follow [Site artwork](docs/Artwork.md) for trusted files under `user/artwork/assets/`. The inherited PHP providers refresh the editor choices after `php bin/grav clearcache` from the Grav root. Keep uploads separate. Site additions need no Node.js build or changes to theme catalogues or blueprints.
- For changes to the field schema, use `node ../aurora/tools/system/blueprints.cjs --child` from this root with the Aurora source checkout next to Comet. Append `--check` to verify. Aurora generates the shared editor text with `npm run blueprints` in its own root. Use `node ../aurora/tools/system/child.cjs` only to refresh the CSS import list. Compile CSS from the Grav root with `php bin/plugin tailwind4 compile comet`.

With both checkouts present, an alternative to the Grav CSS compiler is to run `npm ci` and `npm run build:child` from Aurora. The parent provides the build dependencies. Verify inherited documentation, courses, galleries and editor choices against the parent checkout's `docs/QA.md` with Comet active.

When checking a new Aurora revision, run both `npm run build` and `npm run build:child` from Aurora. Both builds scan the parent checkout, so even artwork labels can affect the compiled CSS. Review `build/css/site.css` in each repository before packaging.

## Draw for the collection

Read the [art direction guide](docs/Comet-Designguide.md). Compare `tidal-strait` and `tidal-manta` before drawing. Design the whole scene individually with a clear relationship between subject, horizon and light. Leave room for live text. Match neighbouring illustrations in silhouette, orbit weight and scale. Preserve the orbit O, warm red and blue accent. Keep celestial pairs free of product labels.

Every panorama needs day and night artwork and a subtle seamless loop. Respect the inherited `svg_motion` setting, reduced motion and print. Comet hides in small details. Keep the same cool grey fur, ear marking, dark suit and red scarf in both modes. Each new pose needs still and animated files.

Edit bundled artwork and bilingual descriptions under `tools/`. Use the shared [identity sources](tools/identities/) for named pairs. Aurora owns shared state copy. Run the affected builder, then `node ../aurora/tools/system/artwork.cjs --child` to refresh the Grav translations. Review the SVGs, public JSON exports and generated `artwork/{en,de}.yaml` together. Keep manual drawings at distinct paths.

Keep mascot scenes and poses free of fixed IDs. For all inline artwork, use scoped classes or data attributes for styling and CSS keyframes or independent offsets for timing. Avoid CSS ID selectors such as `#scarf` and SMIL timing references such as `begin="wave.end+1s"`. Aurora prefixes IDs even on the first insertion, but leaves selectors and timing expressions unchanged. Check two copies on the same page in both colour modes.

## Verify the change

Run PHP_CodeSniffer with PSR-12 on the PHP files and PHPStan at level 8 with Grav’s autoloader and both themes’ sources. Check the atlas and builders with ESLint’s recommended rules for browser scripts and Node.js respectively. Keep the analysers and caches outside this checkout.

- Export an existing pair with `node tools/hero/build.cjs --only tidal-strait` using its actual ID. Run `node tools/hero/check.cjs` and `node tools/identities/build.cjs --check`. Compare both modes, narrow crops and the loop boundary.
- With an Aurora checkout next to Comet, run `node ../aurora/tools/system/check.cjs --child`, `node ../aurora/tools/tests/exports.cjs --child` and `php ../aurora/tools/tests/motion.php --child`.
- On a clean test installation, run `php ../aurora/tools/tests/artwork.php /path/to/grav --child`, `php ../aurora/tools/tests/presentation.php /path/to/grav --child` and `php ../aurora/tools/tests/blueprints.php /path/to/grav --child`. Test saving and reopening a page in Admin separately.
- Run `php ../aurora/tools/tests/layouts.php /path/to/grav --child` and `php ../aurora/tools/preflight.php /path/to/grav --theme=comet`. Test the parent’s bilingual demo with both asset pipelines, inherited settings and a mobile browser with scripts disabled.
- Follow the [preview guide](docs/Release.md) to verify the extracted packages against both build manifests. Test updates and rollback as a pair.
- If `../testing-instance/` is available, verify both themes under `user/themes/` and check that Comet is active. From the Grav root run `php bin/grav clearcache`. Reuse a running local server or start `symfony serve` and use the printed URL. Keep test content and configuration outside this repository. Restore temporary changes and stop only a server you started.

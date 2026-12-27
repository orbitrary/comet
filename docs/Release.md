# Comet developer preview

Try Comet on a test site with Grav 2.2.43 or later in the 2.x series. Comet 0.2.0 requires Aurora 0.2.x. Two builds can share a version number and contain different changes. Use both themes from one verified build. See the [support policy](../SECURITY.md) for the limits of preview builds.

## Install the tested pair

1. Open a successful [Comet preview run](https://github.com/orbitrary/comet/actions/workflows/preview.yml) for the revision you want to test. Download its `verified-grav-…` artifact and unpack it outside the site. Keep `aurora.zip`, `comet.zip` and both `-build.json` files together.
2. Open `comet-build.json` and `aurora-build.json`. Both should have `draft: false` and the same `commits.aurora` value. Run `shasum -a 256 aurora.zip comet.zip` and compare each result with the corresponding entry under `sha256`. If a value differs, get a fresh pair before continuing.
3. Before an update, back up both themes, the active theme name, configuration, content, site artwork, uploads, plugin data and search index outside the document root. Review the [changes for 0.1.x sites](#upgrade-from-an-earlier-preview).
4. Extract both archives in a clean directory. Install `aurora/` and `comet/` side by side under `user/themes/`. For an update, replace the two directories together during maintenance so old files cannot survive. Keep your overrides in `user/config/themes/comet.yaml`.
5. From the Grav root, run `php user/themes/aurora/tools/preflight.php . --theme=comet`. Review the [findings](https://github.com/orbitrary/aurora/blob/preview/docs/Preflight.md) before activating Comet in Admin or setting `pages.theme` to `comet`. Run `php bin/grav clearcache` and refresh any external caches. If you filter YetiSearch Pro results by manual edition, rebuild its pages index with Comet active.

### Verify the update

- Open the home page and [a page with a panorama](Hero.md). Check the header, colours and both versions of the scene. Repeat with your usual cache and asset settings.
- Check an inherited layout, language switching, a missing route and the pages that differ for signed-in visitors.
- Save and reopen a disposable page in Admin. Confirm that the selected panorama and illustration still appear. If a check fails, keep both commit IDs with your notes before [rolling back](#roll-back).

## Upgrade from an earlier preview

Your page filenames, saved artwork IDs and site panorama paths stay the same. If you have custom templates, stylesheets or scripts that refer directly to files inside the themes, update those references when moving from 0.1.x.

| Previous path in Comet | Path in 0.2.0 |
| --- | --- |
| `forms/settings.yaml` | `blueprints/settings.yaml` |
| `blueprints/<type>.yaml` | `blueprints/pages/<type>.yaml` |
| `blueprints/modular/<type>.yaml` | `blueprints/pages/modular/<type>.yaml` |
| `assets/brand/orbitrary/mark.svg` | `images/mark.svg` |
| `assets/hero/tidal/strait-light.svg` | `images/hero/tidal/strait-light.svg` |

The root `blueprints.yaml` remains the package manifest. Keep your own panoramas under `user/artwork/assets/hero/`.

If you supply [custom poses or state mascots](Artwork.md#resolve-artwork), keep a backup and update the files under `user/artwork/assets/comet/` before clearing the cache.

- Use one `poses/<id>.svg` per pose. For example, save the drawing for the `code` pose as `poses/code.svg` without a prefix or variant subfolder.
- Use one `states/<id>.svg` per state mascot. Keep the matching neutral illustration in place. Check that the drawing works with animations disabled.
- Replace direct links to separate still files and lookups of a `static` catalog path with the [inline Twig helper](States.md#choose-a-drawing). For example, `orb_svg('poses', 'code', 'static')` always shows the resting frame.

## Roll back

Restore the previous pair and configuration together. Restore any site artwork or content changed to an incompatible format. If the previous site used a different theme, restore that theme selection. Clear Grav and external page caches, restore or rebuild the prior index and repeat the route checks. Use the [support policy](../SECURITY.md) to choose the right reporting channel.

## Rebuild CSS in an extracted theme

Both ZIPs include compiled CSS. If you edit the CSS sources and use the Tailwind4 plugin, run `php bin/plugin tailwind4 compile comet` from the Grav root and clear the cache.

Alternatively, extract the matching themes side by side and run these commands from the extracted Aurora directory in a POSIX shell. Comet uses the parent’s local Tailwind installation.

~~~sh
npm ci
NODE_PATH="$PWD/node_modules" node_modules/.bin/tailwindcss -i ../comet/css/site.css -o ../comet/build/css/site.css --minify
~~~

If you add or remove a parent stylesheet, regenerate the import list from the Comet source checkout with `node ../aurora/dev/system/child.cjs` before compiling.

## Build from source

Use sibling `aurora/` and `comet/` checkouts with the selected commits. Comet uses Aurora’s Node.js dependencies. Run `npm run check:css -- --child` from Aurora after `npm ci` to check Comet’s compiled stylesheet without rewriting it. From the Aurora source checkout, follow its [release guide](https://github.com/orbitrary/aurora/blob/preview/docs/Release.md), then run the child checks and packaging commands.

~~~sh
npm run build:child
node dev/system/check.cjs --child
node dev/tests/exports.cjs --child
php dev/tests/motion.php --child
python3 dev/release.py --child ../packages
~~~

The packaging tool checks both repositories for local changes. Use `--draft` with a separate output directory for an uncommitted rehearsal. The archive includes the README and installed theme files. Comet’s own [`.gitattributes`](../.gitattributes) marks top-level files and directories to omit with `export-ignore`. This keeps the development sources, alternate brand files and guides out of the archive. Aurora provides templates, shared scripts, translated editor labels and the preflight tool.

## Run the paired checks

On each Comet push, pull request or manual run, the archive job follows the standalone checks. It checks out the latest pushed commit on [Aurora's preview branch](https://github.com/orbitrary/aurora/tree/preview) once and uses that checkout for both themes. Push related Aurora changes first. No repository variable is required.

The job summary links to the Aurora commit even if a later check fails. A rerun can pick up a newer Aurora commit. To reproduce a successful build, check out the exact Aurora and Comet revisions in `comet-build.json` before running the build commands above.

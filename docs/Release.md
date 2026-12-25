# Comet developer preview

Deploy Comet with the exact Aurora revision tested with it. Both themes can share a version number across different preview builds. Record the commit pair and ZIP digests. See [the support policy](../SECURITY.md) before running a production trial.

## Install the tested pair

1. Compare `comet-build.json` and `aurora-build.json`. Both must have `draft: false` and the same `commits.aurora` value. Verify both SHA-256 digests with `shasum -a 256 aurora.zip comet.zip`. Keep the manifests with the release record.
2. On a staging site, back up both theme directories, the active theme name, environment configuration, content, uploads, plugin data and the current search index. Store the backup outside the document root.
3. Extract both archives in a clean directory. Install `aurora/` and `comet/` side by side under `user/themes/`. Replace both directories together during maintenance. Keep the parent directory named `aurora`. Store Comet overrides in `user/config/themes/comet.yaml`.
4. Run `php user/themes/aurora/tools/preflight.php . --theme=comet` from the Grav root. Review the report before changing `pages.theme` to `comet`. Clear the Grav cache with `php bin/grav clearcache` and refresh any external caches. Rebuild the YetiSearch Pro pages index if using edition filters.
5. Verify the Orbitrary identity, both display modes, an inherited page, child artwork, language switching, anonymous and authenticated views, a missing route and a disposable edit in Admin. Use the same asset and cache settings as the intended production site.

Use the matching Aurora build for the new page types, visual artwork picker and chapter decorations. To check for stylesheet drift without rewriting files, run `npm run check:css -- --child` from the sibling Aurora checkout after `npm ci`.

## Roll back

Restore the previous pair and configuration together. Restore any content changed to an incompatible format. If the previous site used a different theme, restore that theme selection. Clear Grav and external page caches, restore or rebuild the prior index and repeat the route checks. Include both commit IDs in a private issue report when relevant.

## Build from source

The initial CLI rehearsal tested both extracted themes together on Grav 2.2.43 and 2.2.48 with PHP 8.5.13. It covered the packaged preflight tool, inherited editor fields, artwork discovery, layout overrides, navigation, publishing and course rendering. Record fresh results against each new commit pair. The parent release guide lists additional plugin checks.

Use sibling `aurora/` and `comet/` checkouts with the selected commits. Comet needs no separate Node.js dependencies. From Aurora, follow its release guide, then run the child checks and packaging commands.

~~~sh
npm run build:child
node tools/system/check.cjs --child
node tools/tests/exports.cjs --child
php tools/tests/motion.php --child
python3 tools/release.py --child ../packages
~~~

The packaging tool checks both repositories for local changes. Use `--draft` with a separate output directory for an uncommitted rehearsal. Comet supplies only its own branding, styles, editor fields, artwork and entry point. Aurora provides templates, shared scripts, translated editor labels and the preflight tool.

## Run the paired checks

On each Comet push, pull request or manual run, the archive job follows the standalone checks. It checks out the latest pushed commit on [Aurora's preview branch](https://github.com/orbitrary/aurora/tree/preview) once and uses that checkout for both themes. Push related Aurora changes first. No repository variable is required.

The job summary links to the Aurora commit even if a later check fails. A rerun can pick up a newer Aurora commit. To reproduce a successful build, check out the exact Aurora and Comet revisions in `comet-build.json` before running the build commands above.

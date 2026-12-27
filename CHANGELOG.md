# Changelog

## [Unreleased]

### v0.2.0

Install this preview with Aurora 0.2.x. If you use custom poses, state mascots or direct image links, follow the [upgrade guide](https://github.com/orbitrary/comet/blob/preview/docs/Release.md) before switching. Existing page artwork IDs still work.

#### Added

- Use Aurora’s `[ti=home]` and `[orb-icon=home]` shortcodes for inline icons with optional accessible labels.

#### Changed

- Include the Tabler webfont through Aurora without a separate setting.
- Use SavEmojis Color and enable SVG animations by default.
- Load inherited settings and shared editor labels when Admin opens Comet, including while another theme is active.
- Group the generated settings form and page forms under `blueprints/settings.yaml` and `blueprints/pages/`. Keep the package manifest in `blueprints.yaml`.
- Move bundled panoramas to `images/hero/`, brand files to `images/` and translations to `languages/`. Keep existing IDs and site panorama paths.
- Use one SVG per pose or state mascot. Name custom files `comet/poses/<id>.svg` or `comet/states/<id>.svg` under `user/artwork/assets/`. The `static` option in `orb_svg` still renders a resting frame.
- Keep development sources and catalogs under `dev/` and link to the guides from the packaged README.

#### Removed

- Retire the offline atlas. The Orbitrary brand kit now holds the profile pictures.

### v0.1.3

#### Added

- Choose text, logo and emoji fonts from Aurora in the theme settings. The default is Noto Color Emoji.
- Use Aurora’s inline typography tools and follow the active Comet palette with colour roles.

### v0.1.2

#### Added

- Add Analemma (`project-analemma`) with day and night views of Comet reflected in a mountain lake and a matching illustration.
- Add 18 light and dark panorama pairs to the new Anomalies category, including Comet waving from an asteroid.
- Expose Aurora's new project, release, decision, documentation and service status forms in the Comet tab.
- Show local artwork previews in compatible Admin 2 editors.
- Optionally show Comet reading or waving at the end of a chapter.
- Check that the atlas keeps same-named parent and child drawings separate in previews, downloads and Twig examples.

#### Changed

- Redraw 257 existing panorama pairs and refresh their English and German catalog entries. Crash site replaces Down the avenue under the existing `district-tram` ID.
- Redraw 18 illustrations and 62 celestial marks. Keep the Asterism and Analemma artwork and all existing IDs and paths.

#### Fixed

- Keep the center of the black hole dark across palettes and draw the telegraph cables behind the nearer mast.
- Link the chapter pose instructions to the motion settings in the same guide.

### v0.1.1

#### Added

- Added 162 panoramas with day and night drawings and 213 illustrations, with English and German editor labels.
- Paired 12 of the new panoramas with matching illustrations under the same celestial names.

#### Fixed

- Kept parent and child artwork with matching paths separate in the offline atlas, including SVG downloads.
- Corrected the description of the red arc above the ice in `project-press` (Tethys).

### v0.1.0

#### Added

- Introduced the Orbitrary identity for Grav 2.x with a red and blue palette, light and dark variants, logos, wordmarks, favicons and profile images.
- Added 153 panoramas and 201 illustrations. The collection includes 51 matching pairs for celestial identities such as Asterism.
- Added 50 empty states with neutral illustrations and optional Comet artwork, plus 50 standalone mascot poses. Both mascot collections include still and animated variants.
- Supplied English and German artwork descriptions, drawing tools, an offline preview atlas, validation checks and design guidelines.
- Added a preview manifest recording the Aurora and Comet revisions and a guide for updating and rolling back the pair.
- Added automatic integration checks against the latest commit on Aurora's preview branch.

#### Changed

- Exposed Aurora’s inherited page visibility controls and optional sharing metadata in Comet’s editor.
- Updated the generated forms and compiled styles for Aurora's navigation, documentation, API references, journals, galleries and courses.
- Converted Comet into an Aurora child theme. Aurora supplies shared layouts, plugin integrations, editor labels and artwork discovery.
- Combined Comet and Aurora artwork in the editor while keeping brand assets, palette defaults and mascot artwork in Comet.
- Refined panoramic scenes and animation loops. The mascot now keeps the same fur, suit and scarf colours in both modes.
- Separated the generated settings form from Comet's version and Aurora dependency constraint. Comet owns its build profile and editor defaults.
- Aligned the Grav requirement with Aurora at 2.2.43 or later in the 2.x series.
- Standardised the palette ID on `comet` and the empty state style on `mascot`.
- Reused the original still poses for shared parts across the mascot scenes, removing twelve duplicate source files.

#### Fixed

- Kept the mobile menu links visible while Alpine is unavailable.
- Aligned the child stylesheet imports with the parent build so Comet needs no separate Tailwind installation.
- Assigned explicit IDs to the six panoramas in the *Quiet horizons* series so reordering them preserves saved selections.
- Kept the IDs and paths of all 34 frontier panoramas stable when inserting or moving drawings.
- Matched atlas profile names by file ID and isolated SVGs with local IDs in repeated previews.
- Updated Git ignore rules to include the compiled stylesheet that supplies the Comet palette.
- Removed the hardcoded release number from the offline atlas.

### v0.0.0

#### Added

- Initial preview

## Releases

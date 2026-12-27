<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/header-dark.svg">
  <img src="images/header-light.svg" alt="Comet. The Orbitrary child theme for Aurora." width="1200">
</picture>

# Comet

Comet is a child theme for [Aurora](https://github.com/orbitrary/aurora). It gives your Grav site the Orbitrary palette, illustrated panoramas and an optional ninja cat. You can keep Aurora’s layouts and give each section its own colours and artwork.

**0.2.0 developer preview** · Start on a test site. Update both themes together. Settings and template paths can change between previews.

[Install Comet](#install-comet) · [Publish a page](#publish-a-page) · [Choose artwork](#choose-artwork) · [Update from an earlier preview](https://github.com/orbitrary/comet/blob/preview/docs/Release.md)

## Install Comet

Use **Grav 2.2.43 or later in the 2.x series** and **Aurora 0.2.x**. Both themes include compiled CSS. No Node.js installation or build step is needed.

1. Get `aurora.zip` and `comet.zip` from **the same successful [Comet preview run](https://github.com/orbitrary/comet/actions/workflows/preview.yml)**. Download the artifact whose name starts with `verified-grav-`. It contains both themes and their [build records](https://github.com/orbitrary/comet/blob/preview/docs/Release.md#install-the-tested-pair).
2. Extract both ZIPs into `user/themes/`. Check that `user/themes/aurora/aurora.php` and `user/themes/comet/comet.php` exist. Keep Aurora installed while Comet is active.
3. On an existing site, run `php user/themes/aurora/tools/preflight.php . --theme=comet` from the Grav root, the folder containing `bin/grav`. Review the [compatibility report](https://github.com/orbitrary/aurora/blob/preview/docs/Preflight.md) before switching.
4. Activate **Comet** in Grav Admin. Alternatively, set `theme: comet` under the existing `pages` key in `user/config/system.yaml`.
5. Run `php bin/grav clearcache` from the Grav root. Open the home page and look for the Orbitrary mark in the header.

Starting with an empty site? You can [try Aurora’s bilingual demo](https://github.com/orbitrary/aurora/blob/preview/docs/examples/README.md) with `pages.theme` set to `comet`. Use a separate test installation with an empty pages directory.

## Configuration

Open **Themes → Comet** in Grav Admin or edit `user/config/themes/comet.yaml`. Comet inherits missing settings from Aurora. Put only your changes in the Comet file. For example, to show a still panorama and use Comet on empty pages, try these settings.

~~~yaml
brand: Field notes       # Site label beside the logo
palette: comet           # Use the Orbitrary colours
home_hero: quiet-orbit   # Show this panorama on the home page
svg_motion: false        # Keep supported artwork still
empty_style: mascot      # Empty pages: mascot or illustration
~~~

For light and dark modes, fonts, navigation, manuals and the footer, use the [same keys as Aurora](https://github.com/orbitrary/aurora/blob/preview/README.md#configuration). You can also [show Comet at the end of a chapter](https://github.com/orbitrary/comet/blob/preview/docs/States.md#show-comet-after-a-chapter) independently of `empty_style`.

<details>
<summary>All comet.yaml defaults with inline comments</summary>

These are the values in the [bundled configuration](comet.yaml). Leave `streams` and `tailwind4` in the theme file unless you maintain a custom theme or build.

~~~yaml
enabled: true              # Enable the theme
brand: Orbitrary           # Site label unless brand_text overrides it
palette: comet             # Default palette for light and dark modes
default_art: quiet-orbit   # Fallback when a hero has no usable panorama ID

# Grav searches Comet first, then Aurora
streams:
  schemes:
    theme:
      type: ReadOnlyStream  # Read theme files through theme://
      prefixes:
        '': ['user://themes/comet', 'user://themes/aurora']  # Lookup order

# Tailwind4 builds one stylesheet from both themes
tailwind4:
  input: css/site.css       # Comet imports Aurora's styles here
  output: build/css/site.css  # Compiled stylesheet served by Comet
  sources:                  # Locations to scan for utility classes
    - '../aurora/templates'
    - '../aurora/js'
    - '../aurora/blueprints'
    - templates
    - blueprints
    - 'user://pages'
    - 'user://config'
    - plugin-templates
  safelist_files:           # Include extra classes from both themes
    - '../aurora/available-classes.md'
    - 'available-classes.md'
~~~

</details>

To replace the logo, upload your images under **Logos and icons**. Choose **Wordmark** if a single image already contains the logo and name. **Logo text** overrides the site label. Use **Customisation** for colour and font overrides, including the emoji font.

## Publish a page

Create `user/pages/01.home/default.md` on an empty site, or edit the front matter of an existing standard page. In Admin, the **Comet** tab offers the same panorama and palette choices.

~~~markdown
---
title: Field notes
hero:
  art: tidal-strait
  kicker: Coastal crossings
  body: Observations from the waterline.
orb:
  palette: sternatlas
  inherit_palette: false
---

A sail appeared between the bridge piers just before sunset.
~~~

You should see a bridge over the water with the page title above the story. Switch between light and dark mode to see the scene change. The page uses the Star atlas palette. Remove `orb.palette` to inherit the section palette or use `palette: default` under `orb` to return to the site palette. Set `inherit_palette: true` to carry your choice into subpages.

With Shortcode Core enabled, try `[ti=home]` for a Tabler icon or `[orb-icon=home]` for an inline SVG. Use `[font=%mono]code font[/font]` and `[color=%accent]accent[/color]` to follow the site settings. Aurora’s [component guide](https://github.com/orbitrary/aurora/blob/preview/docs/Components.md) covers accessible labels, fixed font names and Editor Pro.

### Choose a layout

Comet inherits Aurora’s page types. Follow the examples below with Comet active. In Admin, look for the **Comet** tab on each page.

| Page type | Start with |
| --- | --- |
| A [blog](https://github.com/orbitrary/aurora/blob/preview/docs/Publishing.md) or [modular landing page](https://github.com/orbitrary/aurora/blob/preview/docs/Setup.md) | `blog.md`, `item.md`, `modular.md` |
| A [versioned manual](https://github.com/orbitrary/aurora/blob/preview/docs/Versions.md) | `docs.md`, `doc.md`, `chapter.md` |
| [Projects, downloads or architecture decisions](https://github.com/orbitrary/aurora/blob/preview/docs/Projects.md) | `projects.md`, `project.md`, `releases.md`, `release.md`, `decision.md` |
| An [upgrade guide, glossary or text comparison](https://github.com/orbitrary/aurora/blob/preview/docs/Reference.md) | `migration.md`, `glossary.md`, `diff.md` |
| A [service status page](https://github.com/orbitrary/aurora/blob/preview/docs/Status.md) | `status.md` |
| An [API reference](https://github.com/orbitrary/aurora/blob/preview/docs/Components.md) | `api-collection.md`, `api-endpoint.md` |
| A [course with lessons](https://github.com/orbitrary/aurora/blob/preview/docs/Courses.md) | `course.md`, `lesson.md` |
| A [full-page document, print view or redirect](https://github.com/orbitrary/aurora/blob/preview/docs/Setup.md) | `static.md`, `static-print.md`, `static-redirect.md` |
| An [empty state with a next step](https://github.com/orbitrary/comet/blob/preview/docs/States.md) | `empty.md` |

## Choose artwork

| Guide | What it covers |
| --- | --- |
| [Add a project identity](https://github.com/orbitrary/comet/blob/preview/docs/Artwork.md) | Three trusted SVGs, optional translations and a cache clear |
| [Panoramas](https://github.com/orbitrary/comet/blob/preview/docs/Hero.md) | 334 scenes in 16 categories, including 18 Anomalies, with light and dark drawings and optional motion |
| [Illustrations](https://github.com/orbitrary/comet/blob/preview/docs/Illustrations.md) | 415 small drawings across 14 series |
| [Celestial names](https://github.com/orbitrary/comet/blob/preview/docs/IDENTITIES.md) | 64 named pairs drawn from the panoramas and illustrations |
| [Empty states and poses](https://github.com/orbitrary/comet/blob/preview/docs/States.md) | 50 states with a choice of illustration or mascot, plus 50 independent poses |
| [Art direction](https://github.com/orbitrary/comet/blob/preview/docs/Comet-Designguide.md) | Composition, animation, source files and review steps for new artwork |

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| The page loads without styles | Check both installation paths and [Comet’s compiled stylesheet](build/css/site.css). Clear Grav and browser caches after replacing the themes. |
| I still see the previous home panorama | Check the home page’s `hero.art` first. An explicit page selection takes priority over **Home panorama**. |
| My drawing is missing from the picker | Check the [file locations and naming rules](https://github.com/orbitrary/comet/blob/preview/docs/Artwork.md). A panorama needs both light and dark variants. Clear the Grav cache and reopen the editor. |
| Search shows results from a different manual edition | If you use YetiSearch Pro, rebuild the pages index with Comet active. See [versioned search](https://github.com/orbitrary/aurora/blob/preview/docs/Versions.md). |

Keep site configuration, translations and uploads outside the theme folders. Before replacing either theme, review the [upgrade and rollback guide](https://github.com/orbitrary/comet/blob/preview/docs/Release.md) and [changelog](CHANGELOG.md).

See the [security and support policy](SECURITY.md) for private reporting and public support. See [LICENSE](LICENSE) for distribution terms and credits.

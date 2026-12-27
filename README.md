<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/header-dark.svg">
  <img src="docs/images/header-light.svg" alt="Comet. The Orbitrary child theme for Aurora." width="1200">
</picture>

# Comet

Comet is a Grav 2 theme for publishing with the Orbitrary visual identity. A red orbit, blue accents and quiet panoramic scenes frame the page. A small ninja cat can appear in selected empty states.

## Install Comet

Comet requires **Grav 2.2.43 or later in the 2.x series** and **[Aurora](https://github.com/orbitrary/aurora)**. Check the [theme dependencies](blueprints.yaml) for compatible versions. Aurora provides the page layouts, navigation, plugin integrations, fonts, icons and scripts. Comet supplies its own palette, artwork, branding and editor choices. All theme assets are served locally.

Use the [developer preview guide](docs/Release.md) to match the two build manifests, stage the update and plan a rollback. Aurora supplies dynamic artwork choices, shared editor labels and local WOFF2 fonts. Keep site translations in `user/languages/`.

1. Install Aurora in `user/themes/aurora/`. Check that `user/themes/aurora/aurora.php` exists.
2. Place the contents of this repository in `user/themes/comet/`. The file `comet.php` should sit directly in that directory.
3. Before switching an existing site, run `php user/themes/aurora/tools/preflight.php . --theme=comet` from the Grav root. Review any reported layout, media or plugin differences.
4. Activate **Comet** in Grav Admin. Alternatively, set `theme: comet` under the existing `pages` key in `user/config/system.yaml`.
5. Run `php bin/grav clearcache` from the Grav root and open your site.

The compiled stylesheet is included. Normal use requires no Node.js installation or CSS compilation.

## Set up the site

Open **Themes → Comet** in Admin or put site-specific settings in `user/config/themes/comet.yaml`. This example adds a home page panorama, lets readers choose the brightness and keeps the mascot hidden by default.

~~~yaml
palette: comet
mode: system
allow_mode: true
home_hero: quiet-orbit
empty_style: illustration
svg_motion: false
~~~

| To change | Where to look |
| --- | --- |
| The site name and colors | **Identity** sets the site label, palette and brightness. Color and font overrides apply to the active theme. |
| Fonts and emoji | **Customisation** sets body text, headings, hero titles, quotations, code and the independent emoji face. Noto Color Emoji is the default. Aurora also supplies Noto Emoji, SavEmojis Color and the pixel-style Mona12 Color Emoji as local WOFF2 files. |
| The header | **Logos and icons** lets you upload light and dark logos or wordmarks, set the logo text and font, and supply a favicon and Apple Touch Icon. |
| Motion | **Identity → Enable SVG animations** controls supported inline artwork across the site. Animation starts disabled and respects reduced motion. |
| Social previews | Enable **Identity → Social previews and structured data** to add sharing defaults. Supply an absolute `og:image` URL in the page metadata. |
| The footer | **Footer** displays the year and site title by default. Choose your own text, page route or Twig partial, or hide the footer on a page and its descendants. |

With automatic branding, the mark sits to the left of the logo text. An empty text field uses the site label. An uploaded wordmark replaces the text. If your wordmark includes the mark, choose **Wordmark** to avoid showing it twice. The [Orbitrary wordmark](assets/brand/orbitrary/wordmark-light.svg) already includes its initial O.

With Shortcode Core enabled, use `[font=%mono]code font[/font]` or `[color=%accent]accent[/color]` to follow Comet’s settings. A named family such as `[font="Sora"]fixed face[/font]` stays fixed. Editor Pro lists the font, keyboard key, abbreviation and keep-together tags under **Aurora**. The Core colour dialog also accepts theme roles. See [inline typography](https://github.com/orbitrary/aurora/blob/main/docs/Components.md#format-part-of-a-paragraph).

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

This page uses the Star atlas palette. Remove `orb.palette` to inherit the nearest section setting. Set `inherit_palette: true` to carry a selection into subpages, or `palette: default` on a page to return to the site palette. Readers can switch brightness when allowed, while the editor controls the palette.

### Choose a layout

| Page file | Use |
| --- | --- |
| `default.md`, `blog.md`, `item.md`, `modular.md` | Publish an article, a list of posts, a single post or a page built from sections. |
| `docs.md`, `doc.md`, `chapter.md` | Build a documentation tree. Configure the root route, versions and table of contents under **Documentation**. |
| `projects.md`, `project.md`, `releases.md`, `release.md`, `decision.md` | Publish projects with versioned downloads and linked architecture decisions. |
| `migration.md`, `glossary.md`, `diff.md` | Guide upgrades, link to terms on a single page or compare two text samples. |
| `status.md` | Show a manual service check and public notices from the optional Flex Objects directory. |
| `api-collection.md`, `api-endpoint.md` | Combine linked endpoint pages and inline reference sections. |
| `course.md`, `lesson.md` | Group lessons, add local videos with captions and let readers track progress in their browser. |
| `static.md`, `static-print.md`, `static-redirect.md` | Publish a full-page document, a print view or a redirect. The plain static template places the content directly in the body and keeps the shared head, assets and optional footer. |
| `empty.md` | Explain a state and offer an optional next step. Use `orb.style: mascot` to show Comet on that page. |

To add a small reading or waving pose above the chapter links, enable [chapter decorations](docs/States.md#show-comet-after-a-chapter) on the manual. The setting is off by default.

The [Aurora guides](https://github.com/orbitrary/aurora#guides) cover preflight, the bilingual demo, inherited page visibility and Twig extension blocks. Apply the theme settings to `user/config/themes/comet.yaml`. For version-specific YetiSearch Pro results, rebuild the pages index with Comet active. Optional documentation navigation uses `docs_htmx: true`.

## Choose artwork

| Guide | What it covers |
| --- | --- |
| [Add a project identity](docs/Artwork.md) | Three trusted SVGs, optional translations and a cache clear |
| [Panoramas](docs/Hero.md) | 334 scenes in 16 categories, including 18 Anomalies, with light and dark drawings and optional motion |
| [Illustrations](docs/Illustrations.md) | 415 small drawings across 14 series |
| [Celestial names](docs/IDENTITIES.md) | 64 named pairs drawn from the panoramas and illustrations |
| [Empty states and poses](docs/States.md) | 50 states with a choice of illustration or mascot, plus 50 independent poses |
| [Profile pictures](docs/Profiles.md) | Four Orbitrary profile pictures in SVG and PNG formats |
| [Art direction](docs/Comet-Designguide.md) | Composition, animation, source files and review steps for new artwork |

## Maintain a site

Keep personal settings and uploads outside the theme directory. If you change the CSS source, run `php bin/plugin tailwind4 compile comet` from the Grav root with the Tailwind4 plugin installed. Then clear the Grav cache. An unstyled page usually warrants checking [the compiled stylesheet](build/css/site.css) and the Aurora installation first.

See the [security and support policy](SECURITY.md) for private reporting and public support. See [LICENSE](LICENSE) for distribution terms and credits.

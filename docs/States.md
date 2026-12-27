# Empty states and mascot poses

Use an empty state when the visitor needs to know what happened and what to do next. Each bundled state includes a neutral illustration and a mascot that can appear at rest or in motion. The page supplies the message and the link independently of the picture. See [Site artwork](Artwork.md) to add your own drawings or translations without a build.

- [Add a small decoration below a chapter](#show-comet-after-a-chapter) without changing the navigation.
- [Explain an empty page](#show-a-state-on-a-page) with a heading, picture and optional link.
- [Use an independent pose in Twig](#add-a-pose-without-a-message) with or without animation.

## Show Comet after a chapter

In the **Comet** tab of a manual or chapter, choose **Show Comet at the end of the chapter**. To enable it for a whole guide, add this setting to the guide's `docs.md` file.

~~~yaml
orb:
  chapter_end: true
~~~

The nearest explicit setting in the manual wins. Set it to `false` on a section to hide the decoration there. Leave the field empty to inherit. The default is off.

Comet reads before a link to the next chapter and waves on the last page. The small drawing is decorative and omitted from print. The normal navigation links remain available independently. The [motion settings](#choose-a-drawing) apply to both poses.

## Show a state on a page

Create an `empty.md` page. This example explains why there are no results and offers a link back to the home page.

~~~yaml
---
title: Search
orb:
  show_title: false
  state: search
  style: mascot
  state_title: No matches
  state_body: Try a shorter search term or browse the home page.
  state_action: Back to the home page
  url: /
---
~~~

In Admin, open the **Comet** tab and choose **Empty state** and **Style**. The **Comet** style corresponds to `mascot` in the page header. Set `style: illustration` for the neutral picture or omit the field to inherit the theme's `empty_style` setting. The default is `illustration`.

Leave out any custom text fields to use the Grav translations in the page language. Omit `url` to hide the action. On a multilingual site, put custom text in the corresponding language file, such as `empty.en.md` or `empty.de.md`.

On a dedicated empty page the state title is the main heading. Keep `show_title: false` to prevent a duplicate. On `default.md`, the same state appears below the page content with a secondary heading. A state displays information only. Choosing `404` does not set an HTTP status, and choosing `search` does not run a query.

## Find a state ID

| Situation | IDs |
| --- | --- |
| Collections | `empty`, `drafts`, `calendar`, `favorites`, `archive`, `tasks` |
| Search | `search`, `filtered`, `404`, `location` |
| Access | `locked`, `sign-in`, `expired`, `verify`, `blocked`, `language` |
| Connection | `offline`, `maintenance`, `server-error`, `timeout`, `sync`, `weather` |
| Activity | `success`, `loading`, `update`, `history`, `reports`, `battery`, `coming-soon` |
| Files | `upload`, `files`, `download`, `trash`, `storage`, `corrupt` |
| Messages | `messages`, `notifications`, `comments`, `tickets` |
| Orders | `cart`, `orders`, `receipt` |
| Media | `photos`, `videos`, `audio`, `microphone` |
| People | `team`, `invites`, `contacts`, `profile` |

Quote the numeric ID as `state: '404'` when editing YAML by hand.

## Choose a drawing

Each state occupies a 320 × 200 slot. In the [state catalog](../dev/catalog/states.json), `path` points to the [neutral illustration](../assets/illustrations/comet-states/search.svg) and `comet` to the [mascot](../assets/comet/states/search.svg). Paths start at the theme directory.

Use the Twig helper to follow **Enable SVG animations** in a custom template. It renders the same mascot SVG inline with or without motion. The bundled drawings also stay still in print and for visitors who prefer reduced motion. When loaded directly as an image, the SVG respects those two preferences but cannot read the theme setting.

~~~twig
<div aria-hidden="true">{{ orb_svg('states', 'search', 'comet')|raw }}</div>
~~~

Use `orb_svg('states', 'search', 'static')` to show the mascot at rest or `orb_svg('states', 'search')` for the neutral illustration.

The built-in layout hides the decorative drawing from assistive technology and exposes the text and action. For a meaningful standalone image, write an alternative that describes the selected picture. The catalog's `alt` and `alt_de` describe the mascot.

## Add a pose without a message

The [pose catalog](../dev/catalog/poses.json) lists independent square drawings. Use a pose sparingly where visitors have room to notice it. A cat whose tail gives away his hiding place works well beside a quiet section of text.

~~~twig
{{ orb_svg('poses', 'versteck')|raw }}
~~~

Each pose record points to one SVG in `path`. The example follows the site motion setting. To show the resting frame even when motion is enabled, use `orb_svg('poses', 'versteck', 'static')`. The `static` argument controls inline rendering. There is no separate file to load.

| Group | Pose IDs |
| --- | --- |
| Everyday actions | `code`, `kiste`, `orbit`, `pause`, `post`, `schlaf`, `seil`, `sprung`, `suche`, `versteck`, `wartung`, `winken` |
| In the field | `telescope`, `landing`, `radio`, `meteor`, `saucer`, `fishing`, `flutter`, `seedling`, `kite`, `compass` |
| In the studio | `pizza`, `espresso`, `chemistry`, `paint`, `guitar`, `piano`, `magician`, `sewing`, `blueprints`, `sculptor` |
| Time off | `boat`, `balloon`, `icecream`, `surf`, `skate`, `hammock`, `birthday`, `present`, `campfire`, `read` |
| Ninja tricks | `tip`, `plant`, `fan`, `smoke`, `star`, `balance`, `decoy`, `trap` |

## Create a state or pose

To add a drawing to just your site, use the [site artwork folders](Artwork.md#resolve-artwork). The following steps are for contributors rebuilding the bundled collection from source.

Follow the [art direction guide](Comet-Designguide.md) for character proportions and motion. Aurora owns the shared English and German messages in its `dev/states/content.json`. With both source checkouts side by side, the state builder reads this source and includes the IDs with character descriptions in [labels.json](../dev/states/labels.json). A standalone Comet checkout uses the last exported [state catalog](../dev/catalog/states.json) for the messages. Install Aurora alongside Comet to pick up new states or revised text.

Edit [marks.cjs](../dev/states/marks.cjs) for symbols. The character scenes live in [szenen.cjs](../dev/states/szenen.cjs) and [extra.cjs](../dev/states/extra.cjs), with shared parts in [figur.cjs](../dev/states/figur.cjs). Keep the ID and list order stable because position affects the ornament around each symbol.

For square poses, edit the relevant subject file in [dev/poses/](../dev/poses/). Both poses and state scenes reuse named groups from the [twelve original drawings](../dev/poses/originals/), one `<id>.svg` per original. Preserve the group names and pivot coordinates when editing those drawings and rebuild both collections. A [crop entry](../dev/poses/crop.json) sets the left edge, top edge and side length in stage coordinates. Allow for the moving ears, paws and tail.

Run the relevant builder from the Comet root to export its catalog and SVGs. Append `--check` to either command for a read-only comparison.

~~~sh
node dev/states/build.cjs
node dev/poses/build.cjs
~~~

[Export the translations](Comet-Designguide.md#export-the-translations) and clear the Grav cache after installation. Compare each drawing with motion enabled and disabled in both brightness modes. Check the first and last frames, the full movement range, reduced motion and print.

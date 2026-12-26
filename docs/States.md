# Empty states and mascot poses

Use an empty state when the visitor needs to know what happened and what to do next. Each bundled state includes a neutral illustration, a still mascot and an animated mascot. The page supplies the message and the link independently of the picture. See [Site artwork](Artwork.md) to add your own drawings or translations without a build.

## Show Comet after a chapter

In the **Comet** tab of a manual or chapter, choose **Show Comet at the end of the chapter**. To enable it for a whole guide, add this setting to the guide's `docs.md` file.

~~~yaml
orb:
  chapter_end: true
~~~

The nearest explicit setting in the manual wins. Set it to `false` on a section to hide the decoration there. Leave the field empty to inherit. The default is off.

Comet reads before a link to the next chapter and waves on the last page. The small drawing is decorative and omitted from print. The normal navigation links remain available independently. The [motion settings](#choose-a-drawing) apply to both poses.

## Show a state on a page

Create an `empty.md` page. This example shows a search result with Comet and a link back to the home page.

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

Each state occupies a 320 × 200 slot. In the [state catalog](../catalog/states.json), `path` points to the [neutral illustration](../assets/illustrations/comet-states/search.svg), `static` to the [still character](../assets/comet/static/search.svg), and `comet` to the [animated character](../assets/comet/states/search.svg). Paths start at the theme directory.

The global **Enable SVG animations** switch controls the mascot. When it is off, the theme loads the still file. With motion enabled, the animated SVG remains still in print and for visitors who prefer reduced motion. In a custom template, use the helper to honor the switch.

~~~twig
<div aria-hidden="true">{{ orb_svg('states', 'search', 'comet')|raw }}</div>
~~~

The built-in layout hides the decorative drawing from assistive technology and exposes the text and action. For a meaningful standalone image, write an alternative that describes the selected picture. The catalog's `alt` and `alt_de` describe the mascot.

## Add a pose without a message

The [pose catalog](../catalog/poses.json) lists independent square drawings. Use a pose sparingly where visitors have room to notice it. A cat whose tail gives away his hiding place works well beside a quiet section of text.

~~~twig
{{ orb_svg('poses', 'versteck')|raw }}
~~~

This follows the site motion setting. To request a still file explicitly, use `orb_svg('poses', 'versteck', 'static')`. A pose record uses `path` for animation and `static` for the still.

| Group | Pose IDs |
| --- | --- |
| Everyday actions | `code`, `kiste`, `orbit`, `pause`, `post`, `schlaf`, `seil`, `sprung`, `suche`, `versteck`, `wartung`, `winken` |
| In the field | `telescope`, `landing`, `radio`, `meteor`, `saucer`, `fishing`, `flutter`, `seedling`, `kite`, `compass` |
| In the studio | `pizza`, `espresso`, `chemistry`, `paint`, `guitar`, `piano`, `magician`, `sewing`, `blueprints`, `sculptor` |
| Time off | `boat`, `balloon`, `icecream`, `surf`, `skate`, `hammock`, `birthday`, `present`, `campfire`, `read` |
| Ninja tricks | `tip`, `plant`, `fan`, `smoke`, `star`, `balance`, `decoy`, `trap` |

## Create a state or pose

Follow the [art direction guide](Comet-Designguide.md) for character proportions and motion. Aurora owns the shared English and German messages in its `tools/states/content.json`. With both themes installed side by side, the state builder reads this source and includes the IDs with character descriptions in [labels.json](../tools/states/labels.json). A standalone Comet checkout uses the last exported [state catalog](../catalog/states.json) for the messages. Install Aurora alongside Comet to pick up new states or revised text.

Edit [marks.cjs](../tools/states/marks.cjs) for symbols. The character scenes live in [szenen.cjs](../tools/states/szenen.cjs) and [extra.cjs](../tools/states/extra.cjs), with shared parts in [figur.cjs](../tools/states/figur.cjs). Keep the ID and list order stable because position affects the ornament around each symbol.

For square poses, edit the relevant subject file in [tools/poses/](../tools/poses/). Both poses and state scenes reuse named groups from the [twelve original still drawings](../tools/poses/originals/Statisch/). Preserve the group names and pivot coordinates when editing those drawings and rebuild both collections. A [crop entry](../tools/poses/crop.json) sets the left edge, top edge and side length in stage coordinates. Allow for the moving ears, paws and tail.

Run the relevant builder from the Comet root to export its catalog and SVGs. Append `--check` to either command for a read-only comparison.

~~~sh
node tools/states/build.cjs
node tools/poses/build.cjs
~~~

[Export the translations](Comet-Designguide.md#export-the-translations) and clear the Grav cache after installation. Compare the still and animated drawings in both brightness modes. Check the first and last frames, the full movement range, reduced motion and print.

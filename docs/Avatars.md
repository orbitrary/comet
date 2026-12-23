# Profile pictures and generated avatars

## Choose a profile picture

The [profile folder](../assets/profiles/) contains four compositions for the Orbitrary account. Each places the orbit mark and Comet inside a square frame. Use a PNG for upload and the SVG for further editing. Check the circular crop at the smallest size your service displays.

| Composition | Editable | PNG |
| --- | --- | --- |
| Comet looks through the orbit | [SVG](../assets/profiles/4-durchblick.svg) | [1024 px](../assets/profiles/4-durchblick-1024.png) · [460 px](../assets/profiles/4-durchblick-460.png) |
| Comet hides behind the mark | [SVG](../assets/profiles/1-versteck.svg) | [1024 px](../assets/profiles/1-versteck-1024.png) · [460 px](../assets/profiles/1-versteck-460.png) |
| Night watch | [SVG](../assets/profiles/2-nachtwache.svg) | [1024 px](../assets/profiles/2-nachtwache-1024.png) · [460 px](../assets/profiles/2-nachtwache-460.png) |
| Upside down | [SVG](../assets/profiles/3-kopfueber.svg) | [1024 px](../assets/profiles/3-kopfueber-1024.png) · [460 px](../assets/profiles/3-kopfueber-460.png) |

## Generate a repeatable avatar

Use the local PHP command for individual user pictures. A stable internal ID produces the same 768 × 768 SVG on each run. Different IDs can produce the same picture. Keep the ID as the account key.

Run from the Comet root with PHP 8 or later. These examples write one file each.

~~~sh
php tools/avatars/avatar.php person-0042 > profile.svg
printf '%s' 'person-0042' | php tools/avatars/avatar.php > second-copy.svg
~~~

The first argument is used as supplied. Standard input has trailing line breaks removed. If different spellings should produce one image, normalize them in the caller. The SVG does not contain the input string.

### Generate samples

~~~sh
php tools/avatars/avatar.php --batch ./profiles 250
~~~

Choose a new or empty directory. Batch mode skips duplicate images and stops if a target filename already exists. The count defaults to 250 and is limited to 1–10,000. Files start with `comet-0001.svg`.

### Call the renderer from PHP

For an application with a PHP entry point in the Comet root, load the renderer directly.

~~~php
require_once __DIR__ . '/src/Avatar.php';

$internalId = 'person-0042';
$svg = \Orbitrary\Comet\Avatar::svg($internalId);
~~~

Adjust the include path if your entry point is elsewhere. Keep [src/Avatar.php](../src/Avatar.php) and the [13 face drawings](../assets/avatar/) in their relative locations. The renderer works without a running Grav site and does not expose an HTTP endpoint. Keep names and email addresses out of public image URLs.

The renderer combines a face with one of 16 palettes, a background pattern, a sky motif, a scarf, a tilt and a position. To keep existing assignments stable, preserve the order and lengths of its selection tables, the face filenames and the seed format.

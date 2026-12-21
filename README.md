<div align="center">

# [Blode Icons](https://blode.co/icons)

**React icon library: 4,000+ SVG icons in outline and solid styles, with [Lucide](https://lucide.dev)-compatible props and names**

Import one icon by name, or load any of them on demand at runtime. 579 Lucide names work as they are, so many `lucide-react` imports only need a new path.

<p align="center">
  <a href="https://www.npmjs.com/package/blode-icons-react">
    <img src="https://img.shields.io/npm/v/blode-icons-react?style=flat&colorA=000000&colorB=000000" />
  </a>
  <a href="https://github.com/mblode/icons/blob/main/LICENSE.md">
    <img src="https://img.shields.io/github/license/mblode/icons?style=flat&colorA=000000&colorB=000000" />
  </a>
</p>

</div>

<p align="center">
  <img alt="A grid of outline icons with their names underneath" src=".github/assets/screenshot.jpg" width="800" />
</p>

## Demo

Search every icon by name or category and copy the import.

<p>
<a href="https://blode.co/icons">
<img alt="Browse the icons" src=".github/assets/demo.svg" width="200" />
</a>
</p>

## Install

```bash
npm install blode-icons-react
```

## Quickstart

```tsx
import { ChevronDownIcon } from "blode-icons-react";

export function Disclosure() {
  return <ChevronDownIcon size={20} strokeWidth={1.5} />;
}
```

## Import paths

```tsx
// The whole library, every name carrying an Icon suffix
import { ChevronDownIcon, SparkleIcon } from "blode-icons-react";
// Any icon by name, code-split and loaded on demand
import { DynamicIcon } from "blode-icons-react/dynamic";
// A single icon, for the tightest bundle
import ChevronDownIcon from "blode-icons-react/icons/chevron-down";

<DynamicIcon name="SearchIcon" size={24} />;
```

## Switching from lucide-react

Change the import path:

```diff
- import { Search, Star } from "lucide-react";
+ import { Search, Star, StarFilled } from "blode-icons-react";
```

`size`, `color`, `strokeWidth` and `absoluteStrokeWidth` keep their names and defaults, and `LucideProps` and `LucideIcon` are exported as types. 579 Lucide names resolve, and 549 of those also have a solid version under the same name plus `Filled`.

It is not a full drop-in. 569 of the 2,521 icon names in `lucide-react` 1.94.0 import as they are (checked 21 December 2026). The rest are left out, so a missing name fails at build time instead of rendering the wrong icon. For those, [search the set](https://blode.co/icons) for the closest Blode icon.

[When to use this, and when to use Lucide](https://blode.co/icons/installation#blode-or-lucide)

## Props

Every icon forwards its ref and accepts any SVG attribute, plus these three.

| Prop          | Default        | Description                         |
| ------------- | -------------- | ----------------------------------- |
| `size`        | `24`           | Sets both width and height          |
| `color`       | `currentColor` | Passed to the SVG `color` attribute |
| `strokeWidth` | `2`            | Outline thickness                   |

## Notes

- Solid icons are separate components: `StarIcon` is the outline, `StarFilledIcon` is the solid.
- Every icon is generated from SVGO-optimised source, so nothing arrives with editor cruft in it.
- Part of [Blode](https://blode.co).

## License

MIT

---

Crafted by [<img src="https://blode.co/avatar-circle.png" width="20" align="top" />](https://blode.co) [Matthew Blode](https://blode.co)

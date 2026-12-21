<h3 align="center">blode-icons-react</h3>
<p align="center">React icon library: 4,000+ SVG icons in outline and solid styles, with Lucide-compatible props and names.</p>

<p align="center">
  <a href="https://www.npmjs.com/package/blode-icons-react"><img alt="npm version" src="https://img.shields.io/npm/v/blode-icons-react"></a>
  <a href="https://github.com/mblode/icons/blob/main/LICENSE.md"><img alt="License" src="https://img.shields.io/badge/License-MIT-yellow.svg"></a>
</p>

## Highlights

- **Outline and solid:** the solid version of `StarIcon` is `StarFilledIcon`
- **Lucide-style aliases:** 579 Lucide names (canonical + historical aliases) import straight from this package
- **Verified, not guessed:** every alias is checked by rendering both icons and comparing them, so a Lucide name never resolves to an unrelated drawing
- **Tree-shakeable:** only ship the icons you use
- **Dynamic imports:** load icons by name at runtime
- **Lucide-compatible props:** `size`, `color`, `strokeWidth`, and `absoluteStrokeWidth`

## Install

```bash
npx skills add mblode/icons -g --all -y
```

```bash
npm install blode-icons-react
```

## Quick Start

```tsx
import { AirplaneIcon } from "blode-icons-react";

export default function App() {
  return <AirplaneIcon size={32} color="#0066ff" />;
}
```

### Tree-shaking import

```tsx
import AirplaneIcon from "blode-icons-react/icons/airplane";
```

### Faster builds in Next.js

Add the package to `optimizePackageImports` so barrel imports are rewritten to per-icon deep imports automatically — no need to change your import style:

```ts
// next.config.ts
export default {
  experimental: { optimizePackageImports: ["blode-icons-react"] },
};
```

### Dynamic icon

```tsx
import { DynamicIcon } from "blode-icons-react/dynamic";

<DynamicIcon name="AirplaneIcon" size={24} />;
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

Run `npm run verify:lucide-mapping` in the repo to see the score behind any pair.

## Props

All icons accept standard SVG attributes plus:

- `size` — width and height in pixels (default: `24`)
- `color` — stroke/fill color (default: `"currentColor"`)
- `strokeWidth` — stroke width (default: `2`)
- `absoluteStrokeWidth` — scale stroke with size like lucide-react (default: `false`)

## Agents

- Site: https://blode.co/icons
- MCP: https://blode.co/icons/mcp (`search_icons`, `get_icon`, `get_usage`)
- `llms.txt`: https://blode.co/icons/llms.txt
- shadcn registry: `npx shadcn@latest add https://blode.co/icons/r/<slug>.json`

## License

[MIT](https://github.com/mblode/icons/blob/main/LICENSE.md)

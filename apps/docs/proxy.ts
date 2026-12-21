import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { basePath, siteDescription, siteUrl } from "@/lib/config";

export const config = {
  matcher: ["/", "/installation"],
};

const MARKDOWN_PAGES: Record<string, string> = {
  "/": `# Blode Icons

${siteDescription}

## Overview

Every icon is a tree-shakeable React component. Most have both an outline and
a solid version: \`StarIcon\` and \`StarFilledIcon\`.

- Site: ${siteUrl}
- Source: https://github.com/mblode/icons
- Package: \`blode-icons-react\` on npm

## Installation

\`\`\`bash
npm install blode-icons-react
\`\`\`

See [${basePath}/installation](${siteUrl}/installation) for full setup.

## Usage

\`\`\`tsx
import { CheckIcon } from "blode-icons-react";

export function Example() {
  return <CheckIcon />;
}
\`\`\`

## API

Each icon is retrievable directly as SVG or TSX:

- \`GET ${basePath}/api/icons/{name}/svg\` — SVG source
- \`GET ${basePath}/api/icons/{name}/tsx\` — React component source
- OpenAPI spec: \`${basePath}/api/openapi.json\`
- API catalog: \`${basePath}/.well-known/api-catalog\`

## Agents

- \`${basePath}/llms.txt\` — agent summary
- \`${basePath}/mcp\` — MCP (\`search_icons\`, \`get_icon\`, \`get_usage\`)
- \`${basePath}/.well-known/mcp.json\` — MCP discovery
- APIs are public — no auth required
`,
  "/installation": `# Install

${siteDescription}

\`\`\`bash
npm install blode-icons-react
\`\`\`

## Usage

\`\`\`tsx
import { SearchIcon, Search } from "blode-icons-react";

<SearchIcon size={24} />
<Search size={20} strokeWidth={1.5} />
\`\`\`

Props match lucide-react: \`size\`, \`color\`, \`strokeWidth\`, \`absoluteStrokeWidth\`.

To switch from lucide-react, change the import path to \`blode-icons-react\`.
579 Lucide names resolve. A name without a real Blode match fails at build time.

## When to use this, and when to use Lucide

Checked against Lucide's docs and \`lucide-react\` 1.94.0 on 21 December 2026.

Use Blode Icons when:

- You need a solid style. Blode draws solid icons as their own components. Lucide's docs say fills are officially not supported, though setting \`fill\` works on certain icons.
- You want an outline and a solid for the same icon, such as a selected and unselected tab.

Use Lucide when:

- You are not on React. Lucide has official packages for Vue, Svelte, Solid, Angular, React Native and others. Blode Icons only ships a React package.
- You already use a wide range of Lucide icons. 569 of its 2,521 names import from Blode, so the rest need a replacement picked by hand.
- You rely on \`LucideProvider\` for global size, colour and stroke. Blode Icons has no equivalent.
- You want a set maintained by a large community, with an open process for requesting icons.

## Agents

MCP: ${siteUrl}/mcp — \`search_icons\` → \`get_icon\`

\`\`\`bash
npx skills add mblode/icons -g --all -y
\`\`\`

- ${siteUrl}/llms.txt
- ${siteUrl}/.well-known/mcp.json
`,
};

function prefersMarkdown(accept: string | null): boolean {
  if (!accept) {
    return false;
  }
  const entries = accept.split(",").map((part) => {
    const [type, ...params] = part.trim().split(";");
    const qParam = params.find((p) => p.trim().startsWith("q="));
    const q = qParam ? Number.parseFloat(qParam.trim().slice(2)) : 1;
    return { q: Number.isNaN(q) ? 0 : q, type: type.trim().toLowerCase() };
  });

  const best = entries.reduce((acc, e) => (e.q > acc.q ? e : acc), {
    q: 0,
    type: "",
  });

  return best.type === "text/markdown";
}

export function proxy(request: NextRequest) {
  const accept = request.headers.get("accept");

  if (!prefersMarkdown(accept)) {
    return NextResponse.next();
  }

  const body = MARKDOWN_PAGES[request.nextUrl.pathname];
  if (!body) {
    return NextResponse.next();
  }

  const headers = new Headers({
    "Cache-Control": "public, max-age=0, s-maxage=3600",
    "Content-Type": "text/markdown; charset=utf-8",
    Vary: "Accept",
    "x-markdown-tokens": String(Math.ceil(body.length / 4)),
  });

  return new NextResponse(body, { headers, status: 200 });
}

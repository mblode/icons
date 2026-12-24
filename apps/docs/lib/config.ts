import packageJson from "../../../packages/blode-icons-react/package.json" with { type: "json" };

export const basePath = "/icons";

export const asset = (path: string) => `${basePath}${path}`;

/** Search param that opens an icon's side panel over the grid. */
export const ICON_PARAM = "icon";

/** An icon's own page, which the blode-co app serves at `/icons/{slug}`. */
export const iconHref = (slug: string) => `${basePath}/${slug}`;

/**
 * The grid with an icon's panel open. The query goes straight on `basePath`:
 * `/icons/?icon=` would cost a trailing slash redirect before the panel opens.
 */
export const iconPanelHref = (slug: string) =>
  `${basePath}?${ICON_PARAM}=${encodeURIComponent(slug)}`;

export const siteUrl = `https://blode.co${basePath}`;

export const siteDescription =
  "Open-source React icon library: 4,000+ SVG icons in outline and solid styles, with Lucide-compatible props and 579 Lucide-compatible names.";

export const siteConfig = {
  links: {
    author: "https://blode.co",
    github: "https://github.com/mblode/icons",
  },
  version: packageJson.version,
};

/**
 * Shared by both MCP discovery documents so the advertised tool list cannot
 * drift from what `app/mcp/route.ts` actually registers.
 */
export const mcpServer = {
  description:
    "Search and fetch Blode Icons (MIT) as SVG or React TSX, with Lucide-compatible import snippets.",
  name: "blode-icons",
  toolNames: ["search_icons", "get_icon", "get_usage"],
  url: `${siteUrl}/mcp`,
};

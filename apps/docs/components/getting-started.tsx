import type { ReactNode } from "react";

import { CodeBlock } from "@/components/code-block";
import { CopyPromptButton } from "@/components/copy-prompt-button";
import { InstallTabs } from "@/components/install-tabs";
import { asset, basePath } from "@/lib/config";

const USAGE_EXAMPLE = `import { SearchIcon, Search } from "blode-icons-react";

export function Example() {
  return (
    <>
      <SearchIcon size={24} />
      <Search size={20} strokeWidth={1.5} />
    </>
  );
}`;

const SWITCH_EXAMPLE = `// Before
import { Search, Star } from "lucide-react";

// After
import { Search, Star, StarFilled } from "blode-icons-react";`;

const MCP_EXAMPLE = `{
  "mcpServers": {
    "blode-icons": {
      "url": "https://blode.co/icons/mcp"
    }
  }
}`;

const AGENT_PROMPT = `Use Blode Icons in this project.

Install:
npm install blode-icons-react

Import React icons from the package root. Prefer *Icon names; verified Lucide aliases (no suffix) also work:
import { SearchIcon, Search } from "blode-icons-react";

Props match lucide-react: size, color, strokeWidth, absoluteStrokeWidth.

For agents:
- MCP: https://blode.co/icons/mcp (tools: search_icons, get_icon, get_usage)
- Skill: npx skills add mblode/icons -g --all -y
- Summary: https://blode.co/icons/llms.txt

APIs are public — no auth. Prefer npm install over copying source.`;

function Step({
  n,
  title,
  children,
}: {
  n: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-[2rem_1fr]">
      <div
        aria-hidden="true"
        className="flex size-8 items-center justify-center rounded-full bg-muted text-sm font-medium"
      >
        {n}
      </div>
      <div className="min-w-0">
        <h2 className="text-base font-medium">{title}</h2>
        <div className="mt-2 space-y-3 text-sm leading-relaxed text-muted-foreground">
          {children}
        </div>
      </div>
    </div>
  );
}

export function GettingStarted() {
  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-8">
      <div className="rounded-2xl border bg-background p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-xl font-semibold tracking-tight">Install</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              A React icon library with 4,000+ icons in outline and solid
              styles, Lucide-compatible props and 579 Lucide-compatible names.
              MIT licensed.
            </p>
          </div>
          <CopyPromptButton prompt={AGENT_PROMPT} />
        </div>

        <div className="mt-8 space-y-10">
          <Step n={1} title="Add the package">
            <p>Install once, then import only the icons you use.</p>
            <InstallTabs />
          </Step>

          <Step n={2} title="Drop an icon into your UI">
            <p>
              Prefer <code className="text-foreground">*Icon</code> names.
              Verified Lucide aliases like{" "}
              <code className="text-foreground">Search</code> work too — names
              without a real Blode match are left out on purpose.
            </p>
            <CodeBlock code={USAGE_EXAMPLE} />
            <p>
              Props: <code className="text-foreground">size</code>,{" "}
              <code className="text-foreground">color</code>,{" "}
              <code className="text-foreground">strokeWidth</code>,{" "}
              <code className="text-foreground">absoluteStrokeWidth</code>.
            </p>
          </Step>

          <Step n={3} title="Switch from lucide-react">
            <p>
              Change the import path. Add{" "}
              <code className="text-foreground">Filled</code> to a name for the
              solid version. TypeScript flags any Lucide name Blode doesn’t
              have, and{" "}
              <a
                className="text-foreground underline underline-offset-2"
                href={basePath}
              >
                search
              </a>{" "}
              finds the closest icon.
            </p>
            <CodeBlock code={SWITCH_EXAMPLE} />
          </Step>

          <Step n={4} title="Point your agent at Blode">
            <p>
              Paste this into Cursor, Claude Code, or any MCP client. Then{" "}
              <code className="text-foreground">search_icons</code> →{" "}
              <code className="text-foreground">get_icon</code>.
            </p>
            <CodeBlock code={MCP_EXAMPLE} lang="json" />
            <p>
              Or install the skill:{" "}
              <code className="text-foreground">
                npx skills add mblode/icons -g --all -y
              </code>
              . More in{" "}
              <a
                className="text-foreground underline underline-offset-2"
                href={asset("/llms.txt")}
              >
                llms.txt
              </a>
              .
            </p>
          </Step>
        </div>

        <section
          className="mt-10 scroll-mt-8 border-t pt-8"
          id="blode-or-lucide"
        >
          <h2 className="text-base font-medium">
            When to use this, and when to use Lucide
          </h2>
          <div className="mt-2 space-y-3 text-sm leading-relaxed text-muted-foreground">
            <p>
              Checked against{" "}
              <a
                className="text-foreground underline underline-offset-2"
                href="https://lucide.dev/guide/react"
                rel="noopener noreferrer"
                target="_blank"
              >
                Lucide’s docs
              </a>{" "}
              and <code className="text-foreground">lucide-react</code> 1.94.0
              on 21 December 2026.
            </p>
            <h3 className="font-medium text-foreground">
              Use Blode Icons when
            </h3>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                You need a solid style. Blode draws solid icons as their own
                components. Lucide’s docs say{" "}
                <a
                  className="text-foreground underline underline-offset-2"
                  href="https://lucide.dev/guide/react/advanced/filled-icons"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  fills are officially not supported
                </a>
                , though setting <code className="text-foreground">fill</code>{" "}
                works on certain icons.
              </li>
              <li>
                You want an outline and a solid for the same icon, such as a
                selected and unselected tab.
              </li>
            </ul>
            <h3 className="font-medium text-foreground">Use Lucide when</h3>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                You are not on React. Lucide has{" "}
                <a
                  className="text-foreground underline underline-offset-2"
                  href="https://lucide.dev/packages"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  official packages
                </a>{" "}
                for Vue, Svelte, Solid, Angular, React Native and others. Blode
                Icons only ships a React package.
              </li>
              <li>
                You already use a wide range of Lucide icons. 569 of its 2,521
                names import from Blode, so the rest need a replacement picked
                by hand.
              </li>
              <li>
                You rely on{" "}
                <code className="text-foreground">LucideProvider</code> for
                global size, colour and stroke. Blode Icons has no equivalent.
              </li>
              <li>
                You want a set maintained by a large community, with an open
                process for requesting icons.
              </li>
            </ul>
          </div>
        </section>
      </div>
    </section>
  );
}

import type { Metadata } from "next";

import { GettingStarted } from "@/components/getting-started";
import { siteUrl } from "@/lib/config";
import { pageMetadata } from "@/lib/seo";

const description =
  "Install blode-icons-react, drop icons into your UI, and point your agent at Blode via MCP.";

const title = "Install";

export const metadata: Metadata = pageMetadata({
  cardTitle: "Install Blode Icons",
  description,
  title,
  url: `${siteUrl}/installation`,
});

export default function InstallationPage() {
  return (
    <div className="min-h-screen">
      <main className="pt-4 pb-8">
        <GettingStarted />
      </main>
    </div>
  );
}

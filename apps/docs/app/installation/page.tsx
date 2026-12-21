import type { Metadata } from "next";

import { GettingStarted } from "@/components/getting-started";
import { siteUrl } from "@/lib/config";
import { pageMetadata } from "@/lib/seo";

const description =
  "Install blode-icons-react, use outline and solid icons in React, switch from lucide-react, and see when Lucide is the better choice.";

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

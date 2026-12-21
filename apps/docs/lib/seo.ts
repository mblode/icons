import type { Metadata } from "next";

const productName = "Blode Icons";

/** The card fields every route shares, the root layout included. */
export const sharedOpenGraph = {
  locale: "en_US",
  // Rule 9: every blode.co path is one site. The product name is already in
  // og:title, so this is the only slot left to say who made the thing.
  siteName: "Matthew Blode",
} as const;

export const sharedTwitter = {
  card: "summary_large_image",
  creator: "@mattblode",
} as const;

/**
 * Metadata for every page below the zone root.
 *
 * Next replaces the layout's `openGraph` and `twitter` when a page declares its
 * own, it does not merge them, so the site name, creator and card image are
 * restated here once.
 */
export const pageMetadata = ({
  // The document title template does not reach og:title, and the site name does
  // not name the product, so the card title has to (Rule 8).
  cardTitle,
  description,
  title,
  url,
}: {
  cardTitle?: string;
  description: string;
  title: string;
  url: string;
}): Metadata => {
  const socialTitle = cardTitle ?? `${title} | ${productName}`;
  const images = [
    { alt: productName, height: 630, url: "/opengraph-image", width: 1200 },
  ];
  return {
    alternates: { canonical: url },
    description,
    openGraph: {
      ...sharedOpenGraph,
      description,
      images,
      title: socialTitle,
      type: "article",
      url,
    },
    title,
    twitter: { ...sharedTwitter, description, images, title: socialTitle },
  };
};

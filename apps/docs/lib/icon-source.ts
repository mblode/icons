import { asset } from "@/lib/config";
import type { IconCopyKind } from "@/lib/icon-types";

interface IconSourceRequest {
  copyKind: Exclude<IconCopyKind, "NAME">;
  iconName: string;
}

export const SOURCE_FORMAT_BY_KIND = {
  SVG: "svg",
  TSX: "tsx",
} as const;

export type IconSourceFormat = (typeof SOURCE_FORMAT_BY_KIND)[Exclude<
  IconCopyKind,
  "NAME"
>];

const VALID_ICON_NAME_PATTERN = /^[A-Za-z0-9-]+$/;

export const isValidIconName = (iconName: string) =>
  VALID_ICON_NAME_PATTERN.test(iconName);

/**
 * Fetch a batch of SVGs in one request.
 *
 * The grid renders 120 cells at a time. Fetching each icon separately meant
 * 120 round-trips per batch, so the grid stayed blank until they finished.
 * Requests are split under the API's 200-name cap, and one failed chunk does
 * not discard the others. A missing icon is simply absent from `markup`.
 */
export const SVG_BATCH_LIMIT = 100;

export interface IconSvgBatch {
  /** Names whose request failed; worth retrying. A name the server simply does not have is not listed. */
  failed: string[];
  markup: Record<string, string>;
}

const fetchSvgChunk = async (names: string[]) => {
  const response = await fetch(
    asset(`/api/icons/svg?names=${names.map(encodeURIComponent).join(",")}`),
    { cache: "force-cache" }
  );

  if (!response.ok) {
    throw new Error(`Icon batch failed with ${response.status}`);
  }

  return (await response.json()) as Record<string, string>;
};

export const loadIconSvgBatch = async (
  iconNames: string[]
): Promise<IconSvgBatch> => {
  const valid = iconNames.filter(isValidIconName);
  const chunks: string[][] = [];
  for (let index = 0; index < valid.length; index += SVG_BATCH_LIMIT) {
    chunks.push(valid.slice(index, index + SVG_BATCH_LIMIT));
  }

  const results = await Promise.allSettled(chunks.map(fetchSvgChunk));
  const batch: IconSvgBatch = { failed: [], markup: {} };
  for (const [index, result] of results.entries()) {
    if (result.status === "fulfilled") {
      Object.assign(batch.markup, result.value);
    } else {
      batch.failed.push(...chunks[index]);
    }
  }
  return batch;
};

export const loadIconSource = async ({
  iconName,
  copyKind,
}: IconSourceRequest): Promise<string | null> => {
  if (!isValidIconName(iconName)) {
    return null;
  }

  const format = SOURCE_FORMAT_BY_KIND[copyKind];
  const response = await fetch(
    asset(`/api/icons/${encodeURIComponent(iconName)}/${format}`),
    {
      cache: "force-cache",
    }
  );

  if (!response.ok) {
    return null;
  }

  return response.text();
};

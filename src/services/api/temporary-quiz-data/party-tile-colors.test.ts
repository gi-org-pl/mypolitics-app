import { describe, expect, it } from "vitest";

import { toLibraryAssetId } from "@/utils/asset-library/toLibraryAssetId";

import { TEMPORARY_ORIENTATION_IMAGES } from "./orientation-images";
import { TEMPORARY_PARTY_TILE_COLORS } from "./party-tile-colors";

// The colours of the party tiles, as the manifest of the asset library
// gives them.

describe("TEMPORARY_PARTY_TILE_COLORS", () => {
  it("holds a six-digit hex colour for every tile", () => {
    for (const color of Object.values(TEMPORARY_PARTY_TILE_COLORS)) {
      expect(color).toMatch(/^#[0-9A-F]{6}$/);
    }
  });

  it("has the colour of every tile the quizzes use as an image", () => {
    const missing = Object.values(TEMPORARY_ORIENTATION_IMAGES)
      .flatMap((byType) => Object.values(byType))
      .flatMap((byName) => Object.values(byName))
      .map((image) => toLibraryAssetId(image) ?? image)
      .filter((id) => !Object.hasOwn(TEMPORARY_PARTY_TILE_COLORS, id));

    expect(missing).toEqual([]);
  });
});

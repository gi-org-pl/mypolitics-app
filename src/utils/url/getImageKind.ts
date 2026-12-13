import { LIBRARY_KINDS } from "@/constants/asset-library";
import type { ImageKind } from "@/types/common";
import { toLibraryKind } from "@/utils/asset-library/toLibraryKind";

import { isVectorImage } from "./isVectorImage";

// What the image behind an address is drawn as: a file of the asset library
// as its kind says (a party tile is a picture, SVG or not); otherwise an icon
// the app writes into the address is a glyph, an icon with a size of its
// own, and everything else - any SVG file too (#250) - is a picture.
export const getImageKind = (address?: string | null): ImageKind => {
  const libraryKind = toLibraryKind(address);

  if (libraryKind) return LIBRARY_KINDS[libraryKind].imageKind;

  return isVectorImage(address) ? "glyph" : "picture";
};

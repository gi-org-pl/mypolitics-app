import { isInUnicodeRange } from "@/utils/text/isInUnicodeRange";

import { readUrlAsDataUri } from "../readUrlAsDataUri";
import { getFontFaces } from "./getFontFaces";
import { getUsedCharacters } from "./getUsedCharacters";

// The `@font-face` rules an element needs, each with its file in it: of the
// fonts of the page, those the element names, and of their files, those that
// have a character the element shows. A font that cannot be read is left out,
// and the text is then in the next font of its list.
export const getFontCss = async (node: HTMLElement): Promise<string> => {
  const characters = getUsedCharacters(node);
  const needed = getFontFaces().filter(({ family, unicodeRange }) =>
    [...(characters.get(family) ?? [])].some((character) =>
      isInUnicodeRange(character, unicodeRange),
    ),
  );

  const rules = await Promise.all(
    needed.map(async ({ family, url, weight, unicodeRange }) => {
      const dataUri = await readUrlAsDataUri(url);

      return dataUri
        ? `@font-face{font-family:"${family}";font-weight:${weight};src:url("${dataUri}");unicode-range:${unicodeRange}}`
        : "";
    }),
  );

  return rules.join("\n");
};

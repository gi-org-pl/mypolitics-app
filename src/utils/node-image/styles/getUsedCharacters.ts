import { EMOJI_FONT_FAMILY } from "@/constants/avatar/avatarDrawing";
import { unquote } from "@/utils/text/unquote";

// The emoji font has digits and signs of its own, for emoji made of them;
// alone they are never taken from it.
const LAST_PLAIN_CHARACTER = "ÿ";

// The characters an element shows, by each font family their text names.
export const getUsedCharacters = (
  node: HTMLElement,
): Map<string, Set<string>> => {
  const characters = new Map<string, Set<string>>();
  const texts = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);

  while (texts.nextNode()) {
    const { textContent, parentElement } = texts.currentNode;

    if (!textContent || !parentElement) continue;

    for (const name of getComputedStyle(parentElement).fontFamily.split(",")) {
      const family = unquote(name.trim());
      const known = characters.get(family) ?? new Set();

      for (const character of textContent) {
        if (family !== EMOJI_FONT_FAMILY || character > LAST_PLAIN_CHARACTER) {
          known.add(character);
        }
      }

      characters.set(family, known);
    }
  }

  return characters;
};

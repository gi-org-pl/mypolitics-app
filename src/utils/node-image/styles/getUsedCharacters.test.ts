import { afterEach, describe, expect, it } from "vitest";

import { EMOJI_FONT_FAMILY } from "@/constants/avatar/avatarDrawing";

import { getUsedCharacters } from "./getUsedCharacters";

const render = (html: string): HTMLElement => {
  document.body.innerHTML = `<div style="font-family: 'Roboto', sans-serif">${html}</div>`;

  return document.body.firstElementChild as HTMLElement;
};

const getText = (characters: Map<string, Set<string>>, family: string) =>
  [...(characters.get(family) ?? [])].join("");

describe("getUsedCharacters()", () => {
  afterEach(() => {
    document.body.replaceChildren();
  });

  it("gives the characters of the text by each family it names", () => {
    const characters = getUsedCharacters(
      render('aba<b style="font-family: Poppins">ż</b>'),
    );

    expect(getText(characters, "Roboto")).toBe("ab");
    expect(getText(characters, "sans-serif")).toBe("ab");
    expect(getText(characters, "Poppins")).toBe("ż");
  });

  it("counts no plain character for the emoji font", () => {
    const characters = getUsedCharacters(
      render(
        `<b style="font-family: '${EMOJI_FONT_FAMILY}'">50% \u{1F331}</b>`,
      ),
    );

    expect(getText(characters, EMOJI_FONT_FAMILY)).toContain("\u{1F331}");
    expect(getText(characters, EMOJI_FONT_FAMILY)).not.toContain("5");
  });

  it("gives nothing for an element with no text", () => {
    expect(getUsedCharacters(render("<i></i>")).size).toBe(0);
  });
});

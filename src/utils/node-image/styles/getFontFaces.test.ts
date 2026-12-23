import { afterEach, describe, expect, it, vi } from "vitest";

import { EMOJI_FONT_FAMILY } from "@/constants/avatar/avatarDrawing";

import { getFontFaces } from "./getFontFaces";
import { getStyleRules } from "./getStyleRules";

vi.mock("./getStyleRules");

// jsdom keeps few descriptors of a font, so the rule is made here.
class FontFaceRuleStub {
  style: { getPropertyValue: (name: string) => string };

  constructor(descriptors: Record<string, string>) {
    this.style = { getPropertyValue: (name) => descriptors[name] ?? "" };
  }
}

const stubRules = (...rules: object[]) => {
  vi.stubGlobal("CSSFontFaceRule", FontFaceRuleStub);
  vi.mocked(getStyleRules).mockReturnValue(
    rules.map((rule) => ({
      rule: rule as CSSRule,
      baseUrl: "https://example.com/assets/root.css",
    })),
  );
};

const getPageFaces = () =>
  getFontFaces().filter(({ family }) => family !== EMOJI_FONT_FAMILY);

describe("getFontFaces()", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.resetAllMocks();
  });

  it("reads a font of a stylesheet, with its address from that stylesheet", () => {
    stubRules(
      {},
      new FontFaceRuleStub({
        "font-family": '"Roboto Variable"',
        src: 'url("./roboto.woff2") format("woff2")',
        "font-weight": "100 900",
        "unicode-range": "U+0-FF",
      }),
    );

    expect(getPageFaces()).toEqual([
      {
        family: "Roboto Variable",
        url: "https://example.com/assets/roboto.woff2",
        weight: "100 900",
        unicodeRange: "U+0-FF",
      },
    ]);
  });

  it("takes a font that says no weight and no range for a regular one of everything", () => {
    stubRules(
      new FontFaceRuleStub({ "font-family": "A", src: "url(/a.woff2)" }),
    );

    expect(getPageFaces()).toEqual([
      {
        family: "A",
        url: "https://example.com/a.woff2",
        weight: "400",
        unicodeRange: "U+0-10FFFF",
      },
    ]);
  });

  it("passes over a font of the device", () => {
    stubRules(
      new FontFaceRuleStub({ "font-family": "A", src: 'local("Arial")' }),
    );

    expect(getPageFaces()).toEqual([]);
  });

  it("adds the files of the emoji font, which no stylesheet has", () => {
    stubRules();

    const [face] = getFontFaces();

    expect(face.family).toBe(EMOJI_FONT_FAMILY);
    expect(face.url).toContain(".woff");
  });
});

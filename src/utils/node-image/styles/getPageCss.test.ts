import { afterEach, describe, expect, it, vi } from "vitest";

import { getPageCss } from "./getPageCss";
import { getStyleRules } from "./getStyleRules";

vi.mock("./getStyleRules");

// jsdom has no class for the rule of a font.
class FontFaceRuleStub {
  cssText = "@font-face { font-family: A; }";
}

describe("getPageCss()", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.resetAllMocks();
  });

  it("gives the rules without the fonts, and stops everything that moves", () => {
    vi.stubGlobal("CSSFontFaceRule", FontFaceRuleStub);
    vi.mocked(getStyleRules).mockReturnValue(
      [new FontFaceRuleStub(), { cssText: ".a { color: red; }" }].map(
        (rule) => ({ rule: rule as CSSRule, baseUrl: document.baseURI }),
      ),
    );

    const css = getPageCss();

    expect(css).toContain(".a { color: red; }");
    expect(css).not.toContain("@font-face");
    expect(css).toMatch(/animation:\s*none/);
  });
});

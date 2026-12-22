import { afterEach, describe, expect, it, vi } from "vitest";

import { getStyleRules } from "./getStyleRules";

const addStyle = (css: string) => {
  const style = document.createElement("style");

  style.textContent = css;
  document.head.append(style);

  return style.sheet as CSSStyleSheet;
};

describe("getStyleRules()", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    document.head.replaceChildren();
  });

  it("gives the rules of every stylesheet, in order, with their base address", () => {
    addStyle("a { color: red } b { color: blue }");
    addStyle("i { color: green }");

    const rules = getStyleRules();

    expect(
      rules.map(({ rule }) => (rule as CSSStyleRule).selectorText),
    ).toEqual(["a", "b", "i"]);
    expect(rules[0].baseUrl).toBe(document.baseURI);
  });

  it("passes over a stylesheet that does not show its rules", () => {
    vi.spyOn(
      addStyle("a { color: red }"),
      "cssRules",
      "get",
    ).mockImplementation(() => {
      throw new DOMException("Not allowed", "SecurityError");
    });
    addStyle("i { color: green }");

    expect(getStyleRules()).toHaveLength(1);
  });
});

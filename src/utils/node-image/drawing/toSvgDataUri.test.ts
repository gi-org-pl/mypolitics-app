import { describe, expect, it } from "vitest";

import { toSvgDataUri } from "./toSvgDataUri";

describe("toSvgDataUri()", () => {
  it("wraps the element and its styles in an SVG of its size", () => {
    const element = document.createElement("p");

    element.textContent = "100% & więcej";

    const uri = toSvgDataUri(element, {
      css: "a > b { color: red }",
      width: 600,
      height: 300,
    });
    const content = decodeURIComponent(uri.slice(uri.indexOf(",") + 1));
    const svg = new DOMParser().parseFromString(content, "image/svg+xml");

    expect(uri).toMatch(/^data:image\/svg\+xml/);
    expect(svg.querySelector("parsererror")).toBeNull();
    expect(svg.documentElement.getAttribute("width")).toBe("600");
    expect(svg.documentElement.getAttribute("height")).toBe("300");
    expect(svg.querySelector("p")?.textContent).toBe("100% & więcej");
    expect(svg.querySelector("style")?.textContent).toBe(
      "a > b { color: red }",
    );
  });
});

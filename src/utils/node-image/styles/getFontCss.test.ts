import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { readUrlAsDataUri } from "../readUrlAsDataUri";
import { getFontCss } from "./getFontCss";
import { getFontFaces } from "./getFontFaces";

vi.mock("../readUrlAsDataUri");
vi.mock("./getFontFaces");

const createFace = (family: string, file: string, unicodeRange: string) => ({
  family,
  url: `https://example.com/${file}`,
  weight: "400",
  unicodeRange,
});

const render = (text: string): HTMLElement => {
  document.body.innerHTML = `<p style="font-family: Roboto">${text}</p>`;

  return document.body.firstElementChild as HTMLElement;
};

describe("getFontCss()", () => {
  beforeEach(() => {
    vi.mocked(getFontFaces).mockReturnValue([
      createFace("Roboto", "basic", "U+0-FF"),
      createFace("Roboto", "extended", "U+100-24F"),
      createFace("Poppins", "poppins", "U+0-FF"),
    ]);
    vi.mocked(readUrlAsDataUri).mockImplementation(
      async (url) => `data:,${url.split("/").at(-1)}`,
    );
  });

  afterEach(() => {
    vi.resetAllMocks();
    document.body.replaceChildren();
  });

  it("puts in the files that have a character of the text, and no other", async () => {
    const css = await getFontCss(render("abc"));

    expect(css).toContain("data:,basic");
    expect(css).not.toContain("data:,extended");
    expect(css).not.toContain("data:,poppins");
  });

  it("puts in every file the text needs", async () => {
    const css = await getFontCss(render("aż"));

    expect(css).toContain("data:,basic");
    expect(css).toContain("data:,extended");
  });

  it("leaves out a font that cannot be read", async () => {
    vi.mocked(readUrlAsDataUri).mockResolvedValue(undefined);

    await expect(getFontCss(render("abc"))).resolves.toBe("");
  });
});

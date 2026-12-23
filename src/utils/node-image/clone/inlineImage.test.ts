import { afterEach, describe, expect, it, vi } from "vitest";

import { readUrlAsDataUri } from "../readUrlAsDataUri";
import { inlineImage } from "./inlineImage";

vi.mock("../readUrlAsDataUri");

const readMock = vi.mocked(readUrlAsDataUri);

const createImage = (attributes: Record<string, string> = {}) => {
  const image = document.createElement("img");

  for (const [name, value] of Object.entries(attributes)) {
    image.setAttribute(name, value);
  }

  return image;
};

describe("inlineImage()", () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  it("gives the copy the file itself, and nothing that would wait or choose", async () => {
    readMock.mockResolvedValue("data:,file");
    const attributes = {
      src: "https://example.com/a.png",
      srcset: "b.png 2x",
      loading: "lazy",
    };
    const copy = createImage(attributes);

    await inlineImage(createImage(attributes), copy);

    expect(readMock).toHaveBeenCalledWith("https://example.com/a.png");
    expect(copy).toHaveAttribute("src", "data:,file");
    expect(copy).not.toHaveAttribute("srcset");
    expect(copy).not.toHaveAttribute("loading");
  });

  it("reads the file the browser chose", async () => {
    const source = createImage({ src: "https://example.com/a.png" });

    Object.defineProperty(source, "currentSrc", {
      value: "https://example.com/b.png",
    });
    await inlineImage(source, createImage());

    expect(readMock).toHaveBeenCalledWith("https://example.com/b.png");
  });

  it("hides an image that cannot be read, in its place", async () => {
    readMock.mockResolvedValue(undefined);
    const attributes = { src: "https://example.com/a.png" };
    const copy = createImage(attributes);

    await inlineImage(createImage(attributes), copy);

    expect(copy).not.toHaveAttribute("src");
    expect(copy.style.visibility).toBe("hidden");
  });

  it("asks for nothing for an image without an address", async () => {
    const copy = createImage();

    await inlineImage(createImage(), copy);

    expect(readMock).not.toHaveBeenCalled();
  });
});

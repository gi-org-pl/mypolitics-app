import { afterEach, describe, expect, it, vi } from "vitest";

import { readUrlAsDataUri } from "../readUrlAsDataUri";
import { inlineStyleUrls } from "./inlineStyleUrls";

vi.mock("../readUrlAsDataUri");

const readMock = vi.mocked(readUrlAsDataUri);

const createElement = (backgroundImage: string) => {
  const element = document.createElement("span");

  element.style.backgroundImage = backgroundImage;
  document.body.append(element);

  return element;
};

describe("inlineStyleUrls()", () => {
  afterEach(() => {
    vi.resetAllMocks();
    document.body.replaceChildren();
  });

  it("puts every image of the style in the copy", async () => {
    readMock.mockImplementation(async (url) => `data:,${url.at(-1)}`);
    const copy = document.createElement("span");
    const source = createElement(
      'url("https://example.com/a"), url("https://example.com/b")',
    );

    await inlineStyleUrls(source, copy);

    expect(copy.style.backgroundImage).toBe('url("data:,a"), url("data:,b")');
  });

  it("leaves a style with nothing to read alone", async () => {
    const copy = document.createElement("span");

    await inlineStyleUrls(createElement('url("data:,a")'), copy);
    await inlineStyleUrls(createElement("none"), copy);

    expect(readMock).not.toHaveBeenCalled();
    expect(copy.style.backgroundImage).toBe("");
  });
});

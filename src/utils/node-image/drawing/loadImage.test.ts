import { afterEach, describe, expect, it, vi } from "vitest";

import { loadImage } from "./loadImage";

// jsdom loads no images: this one answers as told, once it has an address.
const stubImage = (event: "onload" | "onerror") => {
  class ImageStub {
    onload?: () => void;
    onerror?: () => void;
    address = "";

    set src(value: string) {
      this.address = value;
      queueMicrotask(() => this[event]?.());
    }
  }

  vi.stubGlobal("Image", ImageStub);
};

describe("loadImage()", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("gives an image that has loaded", async () => {
    stubImage("onload");

    await expect(loadImage("data:,a")).resolves.toMatchObject({
      address: "data:,a",
    });
  });

  it("rejects for one that cannot be shown", async () => {
    stubImage("onerror");

    await expect(loadImage("data:,a")).rejects.toThrow();
  });
});

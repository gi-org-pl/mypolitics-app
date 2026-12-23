import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { NODE_IMAGE_WIDTH } from "@/constants/node-image";

import { drawSvgToCanvas } from "./drawing/drawSvgToCanvas";
import { renderNodeToPng } from "./renderNodeToPng";
import { getFontCss } from "./styles/getFontCss";

vi.mock("./drawing/drawSvgToCanvas");
vi.mock("./styles/getFontCss");

// jsdom lays nothing out: the element is given a size.
const createNode = (width: number, height: number): HTMLElement => {
  const node = document.createElement("div");

  Object.defineProperties(node, {
    offsetWidth: { value: width },
    offsetHeight: { value: height },
  });
  node.textContent = "Karta";
  document.body.append(node);

  return node;
};

const stubPicture = (blob: Blob | null) => {
  vi.mocked(drawSvgToCanvas).mockResolvedValue({
    toBlob: (callback: BlobCallback) => callback(blob),
  } as HTMLCanvasElement);
};

describe("renderNodeToPng()", () => {
  beforeEach(() => {
    vi.mocked(getFontCss).mockResolvedValue("@font-face{}");
  });

  afterEach(() => {
    vi.resetAllMocks();
    document.body.replaceChildren();
  });

  it("draws the element with its fonts, as wide as a picture, in its own proportion", async () => {
    const blob = new Blob();

    stubPicture(blob);

    await expect(renderNodeToPng(createNode(600, 315))).resolves.toBe(blob);

    const [svg, size] = vi.mocked(drawSvgToCanvas).mock.calls[0];

    expect(size).toEqual({ width: NODE_IMAGE_WIDTH, height: 567 });
    expect(decodeURIComponent(svg)).toContain("Karta");
    expect(decodeURIComponent(svg)).toContain("@font-face{}");
  });

  it("rejects when the canvas gives no picture", async () => {
    stubPicture(null);

    await expect(renderNodeToPng(createNode(600, 315))).rejects.toThrow();
  });
});

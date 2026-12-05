import { describe, expect, it } from "vitest";

import { renderShareImage } from "./renderShareImage";

const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

// The width and height of a PNG, from its IHDR chunk.
const readPngSize = (png: Uint8Array) => {
  const view = new DataView(png.buffer, png.byteOffset, png.byteLength);

  return { width: view.getUint32(16), height: view.getUint32(20) };
};

describe("renderShareImage()", () => {
  describe("given an element with Polish text", () => {
    it("renders a PNG of 1200 x 630", async () => {
      const png = await renderShareImage(
        <div
          style={{
            display: "flex",
            width: 1200,
            height: 630,
            fontFamily: "Poppins",
            fontSize: 64,
          }}
        >
          Zażółć gęślą jaźń
        </div>,
      );

      expect([...png.slice(0, 8)]).toEqual(PNG_SIGNATURE);
      expect(readPngSize(png)).toEqual({ width: 1200, height: 630 });
    });
  });
});

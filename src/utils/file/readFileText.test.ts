import { describe, expect, it, vi } from "vitest";

import { readFileText } from "./readFileText";

const createFiles = (...files: { name: string; text: BlobPart }[]) =>
  files.map(({ name, text }) => new File([text], name)) as unknown as FileList;

describe("readFileText()", () => {
  describe("given no file list", () => {
    it("answers nothing", async () => {
      expect(await readFileText(null)).toBeUndefined();
    });
  });

  describe("given an empty file list", () => {
    it("answers nothing", async () => {
      expect(await readFileText(createFiles())).toBeUndefined();
    });
  });

  describe("given a chosen file", () => {
    it("answers its text and name", async () => {
      expect(
        await readFileText(createFiles({ name: "szkic.json", text: "{}" })),
      ).toEqual({ text: "{}", name: "szkic.json" });
    });

    it("reads only the first of several", async () => {
      expect(
        await readFileText(
          createFiles(
            { name: "a.json", text: "A" },
            { name: "b.json", text: "B" },
          ),
        ),
      ).toEqual({ text: "A", name: "a.json" });
    });
  });

  describe("given a file the browser cannot read", () => {
    it("answers its name, marked unreadable", async () => {
      vi.spyOn(FileReader.prototype, "readAsArrayBuffer").mockImplementation(
        () => {
          throw new Error("NotReadableError");
        },
      );

      expect(
        await readFileText(createFiles({ name: "zablokowany.json", text: "" })),
      ).toEqual({ name: "zablokowany.json", isUnreadable: true });
      vi.restoreAllMocks();
    });
  });

  describe("given a file saved in another encoding than UTF-8", () => {
    it("marks it unreadable instead of losing its letters", async () => {
      const windows1250 = new Uint8Array([0x7a, 0xb3, 0x6f, 0x74, 0x79]);

      expect(
        await readFileText(
          createFiles({ name: "stary.json", text: windows1250 }),
        ),
      ).toEqual({ name: "stary.json", isUnreadable: true });
    });
  });
});

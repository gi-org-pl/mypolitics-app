import { describe, expect, it } from "vitest";

import { readFileText } from "./readFileText";

// jsdom's File has no text(), so the files here bring their own.
const createFiles = (...files: { name: string; text: string }[]) =>
  files.map(({ name, text }) => ({
    name,
    text: async () => text,
  })) as unknown as FileList;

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
      const files = [
        {
          name: "zablokowany.json",
          text: async () => {
            throw new Error("NotReadableError");
          },
        },
      ] as unknown as FileList;

      expect(await readFileText(files)).toEqual({
        name: "zablokowany.json",
        isUnreadable: true,
      });
    });
  });
});

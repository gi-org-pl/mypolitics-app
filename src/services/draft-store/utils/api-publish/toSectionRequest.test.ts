import { describe, expect, it } from "vitest";

import type { ResultModuleDraft } from "@/types/quiz-draft";

import { toSectionRequest } from "./toSectionRequest";

const languages = { default: "pl", supported: ["pl", "en", "uk"] };

const module = (
  overrides: Partial<ResultModuleDraft> = {},
): ResultModuleDraft => ({
  id: "00000000-0000-4000-8000-000000000101",
  type: "nolan_chart",
  position: 7,
  column: "end",
  orientationIds: ["o1"],
  axisIds: ["x", "y"],
  values: [],
  ...overrides,
});

describe("toSectionRequest()", () => {
  describe("given a module with settings, colours and texts", () => {
    const request = toSectionRequest(
      module({
        values: [
          { key: "marker", value: 40 },
          { key: "color.topLeft", value: "#f00" },
          { key: "color.topRight", value: "oklch(0.6 0.2 25)" },
          { key: "description", value: "Opis" },
          { key: "label.centre", value: { pl: "Środek", en: "" } },
          { key: "label.topLeftModerate", value: { en: "Left" } },
          { key: "label.topLeftExtreme", value: { pl: "", en: "" } },
          { key: "title", value: 5 },
        ],
      }),
      2,
      languages,
    );

    it("sends the position it is given and what it points at", () => {
      expect(request).toMatchObject({
        type: "nolan_chart",
        position: 2,
        column: "end",
        orientationIds: ["o1"],
        axisIds: ["x", "y"],
      });
    });

    it("sends settings and colours the API takes as its config", () => {
      expect(request.config).toEqual([
        { key: "marker", value: 40 },
        { key: "color.topLeft", value: "#FF0000" },
      ]);
    });

    it("sends texts in every language, filled from the default one, and drops empty ones", () => {
      expect(request.copies).toEqual([
        { key: "description", value: { pl: "Opis", en: "Opis", ua: "Opis" } },
        {
          key: "label.centre",
          value: { pl: "Środek", en: "Środek", ua: "Środek" },
        },
        {
          key: "label.topLeftModerate",
          value: { pl: "Left", en: "Left", ua: "Left" },
        },
        { key: "title", value: { pl: "5", en: "5", ua: "5" } },
      ]);
    });
  });

  describe("given a module that repeats a key and what it points at", () => {
    it("sends each once, with the first value of the key", () => {
      expect(
        toSectionRequest(
          module({
            orientationIds: ["o1", "o2", "o1"],
            axisIds: ["x", "x"],
            values: [
              { key: "marker", value: 40 },
              { key: "description", value: "Opis" },
              { key: "marker", value: 60 },
              { key: "description", value: "Inny opis" },
            ],
          }),
          0,
          languages,
        ),
      ).toMatchObject({
        orientationIds: ["o1", "o2"],
        axisIds: ["x"],
        config: [{ key: "marker", value: 40 }],
        copies: [
          {
            key: "description",
            value: { pl: "Opis", en: "Opis", ua: "Opis" },
          },
        ],
      });
    });
  });

  describe("given a header with the name of the comparison", () => {
    it("leaves that name out", () => {
      const request = toSectionRequest(
        module({
          type: "header",
          values: [
            { key: "label.compare", value: "z kandydatem" },
            { key: "label.link", value: "Strona" },
          ],
        }),
        0,
        languages,
      );

      expect(request.copies).toEqual([
        {
          key: "label.link",
          value: { pl: "Strona", en: "Strona", ua: "Strona" },
        },
      ]);
    });
  });

  describe("given a module that says how its axes are read", () => {
    it.each(["separate", { pl: "separate" }])(
      "leaves the setting out, as the API refuses it: %j",
      (value) => {
        const request = toSectionRequest(
          module({
            type: "double_axis",
            values: [
              { key: "axisScale", value },
              { key: "marker", value: 40 },
            ],
          }),
          0,
          languages,
        );

        expect(request.config).toEqual([{ key: "marker", value: 40 }]);
        expect(request.copies).toEqual([]);
      },
    );
  });

  describe("given a header that says which match it names", () => {
    it.each([
      ["closest", []], // the default, which the API has no word for
      ["no_match", [{ key: "lowMatch", value: "no_match" }]],
      ["named", [{ key: "lowMatch", value: "named" }]],
    ])("sends the choice unless it is the default: %s", (value, config) => {
      const request = toSectionRequest(
        module({ type: "header", values: [{ key: "lowMatch", value }] }),
        0,
        languages,
      );

      expect(request.config).toEqual(config);
    });
  });

  describe("given another module with a name of the comparison", () => {
    it("keeps it", () => {
      const request = toSectionRequest(
        module({
          type: "archetype",
          values: [{ key: "label.compare", value: "z kandydatem" }],
        }),
        0,
        { default: "pl", supported: ["pl"] },
      );

      expect(request.copies).toEqual([
        { key: "label.compare", value: { pl: "z kandydatem" } },
      ]);
    });
  });

  describe("given texts of spaces only", () => {
    it("fills them from another language, and leaves out one blank in every language", () => {
      const request = toSectionRequest(
        module({
          values: [
            { key: "description", value: { pl: "Opis", en: " " } },
            { key: "label.link", value: { pl: " ", en: "Program" } },
            { key: "label.empty", value: { pl: " ", en: "" } },
            { key: "title", value: "  " },
          ],
        }),
        0,
        { default: "pl", supported: ["pl", "en"] },
      );

      expect(request.copies).toEqual([
        { key: "description", value: { pl: "Opis", en: "Opis" } },
        { key: "label.link", value: { pl: "Program", en: "Program" } },
      ]);
    });
  });
});

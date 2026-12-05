import { describe, expect, it } from "vitest";

import { resultModuleResponseSchema } from "@/services/api/schemas/resultModule";

import { toResultModule } from "./toResultModule";

const known = {
  orientationIds: new Set(["left", "right", "hidden"]),
  axisIds: new Set(["economy", "society"]),
};

const read = (
  response: Record<string, unknown>,
): ReturnType<typeof toResultModule> =>
  toResultModule(
    resultModuleResponseSchema.parse({
      id: "m1",
      type: "single_axis",
      position: 0,
      ...response,
    }),
    known,
  );

describe("toResultModule()", () => {
  describe("given a record with every field", () => {
    it("reads each field as sent, and the settings and the texts by key", () => {
      expect(
        read({
          id: "0d6b0f7e",
          type: "horizontal_bar",
          position: 3,
          column: "end",
          orientationIds: ["right", "left"],
          axisIds: ["society"],
          config: [
            { key: "selection", value: "linked_to_leader" },
            { key: "groupBy", value: "category" },
            { key: "visibleRows", value: 5 },
          ],
          copies: [
            { key: "title", value: "Partie" },
            {
              key: "description",
              value: "Partie najbliższe twojej tożsamości.",
            },
          ],
        }),
      ).toStrictEqual({
        id: "0d6b0f7e",
        type: "horizontal_bar",
        position: 3,
        column: "end",
        orientationIds: ["right", "left"],
        axisIds: ["society"],
        config: {
          selection: "linked_to_leader",
          groupBy: "category",
          visibleRows: 5,
        },
        copies: {
          title: "Partie",
          description: "Partie najbliższe twojej tożsamości.",
        },
      });
    });
  });

  describe("given only an identifier, a type and a position", () => {
    it("holds the default of every other field, and no settings or texts", () => {
      expect(read({})).toStrictEqual({
        id: "m1",
        type: "single_axis",
        position: 0,
        column: "start",
        orientationIds: [],
        axisIds: [],
        config: {},
        copies: {},
      });
    });
  });

  describe("given settings and texts", () => {
    it("keeps them as saved, whatever the type of the record reads", () => {
      const config = [
        { key: "marker", value: "none" },
        { key: "selection", value: "nobody" },
        { key: "visibleRows", value: 0 },
        { key: "color.topLeft", value: "red" },
        { key: "sortBy", value: "name" },
      ];
      const copies = [
        { key: "title", value: "  Partie\n" },
        { key: "label.centre", value: " \n " },
        { key: "note", value: "Uwaga" },
      ];
      const expected = {
        config: {
          marker: "none",
          selection: "nobody",
          visibleRows: 0,
          "color.topLeft": "red",
          sortBy: "name",
        },
        copies: { title: "  Partie\n", "label.centre": " \n ", note: "Uwaga" },
      };

      for (const type of ["single_axis", "header", "nolan_chart"]) {
        expect(read({ type, config, copies })).toMatchObject(expected);
      }
    });

    it("skips a pair that cannot be read, and keeps the first of two with the same key", () => {
      expect(
        read({
          config: [
            { key: "marker", value: 20 },
            { key: "bounds", value: { min: 1 } },
            { value: "bez klucza" },
            { key: "marker", value: 80 },
          ],
          copies: [
            { key: "title", value: "Partie" },
            { key: "description", value: 7 },
            { key: "title", value: "Inne" },
          ],
        }),
      ).toMatchObject({ config: { marker: 20 }, copies: { title: "Partie" } });
    });

    it.each([
      [undefined],
      [null],
      ["title"],
      [7],
      [{ title: "Partie" }],
    ])("holds no settings and no texts for %j, which is not a list", (list) => {
      expect(read({ config: list, copies: list })).toMatchObject({
        config: {},
        copies: {},
      });
    });
  });

  describe("given a record that still sends its values in one list, as the earlier contract had it", () => {
    it("reads none of them", () => {
      expect(
        read({
          values: [
            { key: "marker", value: 20 },
            { key: "title", value: "Partie" },
          ],
        }),
      ).toMatchObject({ config: {}, copies: {} });
    });
  });

  describe("given a record that sends its title, description, parameters, labels or colours as fields", () => {
    it("reads none of them: they are neither fields, settings nor texts of the record", () => {
      const record = read({
        type: "nolan_chart",
        title: "Kompas",
        description: "Dwie osie.",
        params: { marker: 60 },
        labels: { centre: "Centrum" },
        colors: { topLeft: "#ef4444" },
      });

      expect(record).toStrictEqual({
        id: "m1",
        type: "nolan_chart",
        position: 0,
        column: "start",
        orientationIds: [],
        axisIds: [],
        config: {},
        copies: {},
      });
    });
  });

  describe("given identifiers of orientations and axes", () => {
    it("keeps the ones the quiz has, in the order sent, a hidden one included", () => {
      expect(
        read({
          orientationIds: ["hidden", "right", "left"],
          axisIds: ["society", "economy"],
        }),
      ).toMatchObject({
        orientationIds: ["hidden", "right", "left"],
        axisIds: ["society", "economy"],
      });
    });

    it("drops the ones the quiz does not have, and anything that is not text", () => {
      expect(
        read({
          orientationIds: ["centre", "left", 7, null, "economy"],
          axisIds: ["left", "economy", {}, "ecology"],
        }),
      ).toMatchObject({ orientationIds: ["left"], axisIds: ["economy"] });
    });

    it("keeps a repeated one once, at its first place", () => {
      expect(
        read({
          orientationIds: ["right", "left", "right", "left", "hidden"],
          axisIds: ["society", "society", "economy", "society"],
        }),
      ).toMatchObject({
        orientationIds: ["right", "left", "hidden"],
        axisIds: ["society", "economy"],
      });
    });
  });
});

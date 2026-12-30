import { describe, expect, it } from "vitest";

import { HOME_EDITOR_EXAMPLES } from "./home-editor-examples";

const examples = Object.entries(HOME_EDITOR_EXAMPLES);

describe("HOME_EDITOR_EXAMPLES", () => {
  it("shows a different kind of result in every example", () => {
    const kinds = examples.map(([, { stage }]) => stage.kind);

    expect(new Set(kinds).size).toBe(examples.length);
  });

  describe.each(examples)(
    "%s",
    (id, { people, orientations, stage, ...example }) => {
      const ids = orientations.map((orientation) => orientation.id);

      it("is kept under its own id", () => {
        expect(example.id).toBe(id);
      });

      it("has six different people, each with an orientation of the quiz", () => {
        expect(new Set(people.map(({ figure }) => figure)).size).toBe(6);
        for (const { orientationId } of people) {
          expect(ids).toContain(orientationId);
        }
      });

      it("gives every orientation to somebody", () => {
        for (const orientationId of ids) {
          expect(people.map((person) => person.orientationId)).toContain(
            orientationId,
          );
        }
      });

      it("puts everybody inside the result, each at a place of their own", () => {
        for (const { left, top } of people) {
          expect(left).toBeGreaterThan(0);
          expect(left).toBeLessThan(1);
          expect(top).toBeGreaterThan(0);
          expect(top).toBeLessThan(1);
        }
        expect(
          new Set(people.map(({ left, top }) => `${left}-${top}`)).size,
        ).toBe(people.length);
      });

      it("says in words that it is an example", () => {
        expect(example.description.message).toMatch(/^Przykład: /);
      });

      it("names only orientations of the quiz in its result", () => {
        const named =
          stage.kind === "compass"
            ? Object.values(stage.quadrants)
            : stage.kind === "ranking"
              ? Object.keys(stage.values)
              : stage.kind === "axis"
                ? [stage.startId, stage.endId]
                : ids;

        expect(new Set(named)).toEqual(new Set(ids));
      });
    },
  );

  it("puts people of the compass in the quarter of their orientation", () => {
    const { people, stage } = HOME_EDITOR_EXAMPLES.commune;

    if (stage.kind !== "compass") throw new Error("not a compass");
    for (const { left, top, orientationId } of people) {
      const quarter = `${top < 0.5 ? "top" : "bottom"}${left < 0.5 ? "Left" : "Right"}`;

      expect(stage.quadrants[quarter as keyof typeof stage.quadrants]).toBe(
        orientationId,
      );
    }
  });
});

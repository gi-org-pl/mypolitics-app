import { describe, expect, it } from "vitest";

import { withParentMeta } from "./withParentMeta";

const ROOT_META = [
  { title: "myPolitics" },
  { property: "og:title", content: "myPolitics" },
  { charSet: "utf-8" },
];

describe("withParentMeta()", () => {
  describe("given a route that adds a tag of its own", () => {
    it("keeps the tags of its parent and adds its own after them", () => {
      expect(
        withParentMeta(
          [{ meta: ROOT_META }, { meta: [] }],
          [{ name: "robots", content: "noindex" }],
        ),
      ).toEqual([...ROOT_META, { name: "robots", content: "noindex" }]);
    });
  });

  describe("given a route that sets a tag its parent has", () => {
    it("replaces the parent's tag and keeps the others", () => {
      expect(
        withParentMeta(
          [{ meta: ROOT_META }, { meta: [] }],
          [{ title: "Regulamin | myPolitics" }],
        ),
      ).toEqual([
        { property: "og:title", content: "myPolitics" },
        { charSet: "utf-8" },
        { title: "Regulamin | myPolitics" },
      ]);
    });
  });

  describe("given a route nested deeper", () => {
    it("starts from the tags of the route right above it", () => {
      expect(
        withParentMeta(
          [
            { meta: ROOT_META },
            { meta: [{ title: "Quizy | myPolitics" }] },
            { meta: [] },
          ],
          [],
        ),
      ).toEqual([{ title: "Quizy | myPolitics" }]);
    });
  });

  describe("given the root route itself", () => {
    it("has no parent, so only its own tags", () => {
      expect(withParentMeta([{ meta: [] }], ROOT_META)).toEqual(ROOT_META);
      expect(withParentMeta([], ROOT_META)).toEqual(ROOT_META);
    });
  });
});

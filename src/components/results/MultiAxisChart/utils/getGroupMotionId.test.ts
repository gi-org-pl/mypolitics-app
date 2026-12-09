import { describe, expect, it } from "vitest";

import { getGroupMotionId } from "./getGroupMotionId";

describe("getGroupMotionId()", () => {
  describe("given the id of the first axis of a group", () => {
    it("is the id its heading carries in both views", () => {
      expect(getGroupMotionId("worldview")).toBe("group-worldview");
    });
  });
});

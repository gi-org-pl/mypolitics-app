import { afterEach, describe, expect, it, vi } from "vitest";

import { stubViewTransitions } from "./stubViewTransitions";

describe("stubViewTransitions()", () => {
  let restore = () => undefined as void;

  afterEach(() => restore());

  describe("given a transition started", () => {
    it("runs the update at once and records the call", async () => {
      const stub = stubViewTransitions();
      const update = vi.fn();

      restore = stub.restore;
      const transition = document.startViewTransition(update);

      await transition.finished;
      expect(update).toHaveBeenCalledOnce();
      expect(stub.start).toHaveBeenCalledOnce();
    });
  });

  describe("once restored", () => {
    it("leaves the document without view transitions again", () => {
      stubViewTransitions().restore();

      expect("startViewTransition" in document).toBe(false);
    });
  });
});

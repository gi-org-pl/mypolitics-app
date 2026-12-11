import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { SurveySlugsOutcome } from "@/types/admin";

import { type SaveSurveySlugs, useAdminQuizSlugs } from "./useAdminQuizSlugs";

const SAVED = ["woda"];

// A save that answers when the test lets it, so what is shown while it runs
// can be read.
const createPendingSave = () => {
  const answers: ((outcome: SurveySlugsOutcome) => void)[] = [];
  const save = vi.fn<SaveSurveySlugs>(
    () => new Promise((resolve) => answers.push(resolve)),
  );

  return {
    save,
    answer: (outcome: SurveySlugsOutcome) => answers.shift()?.(outcome),
  };
};

const setup = (
  save: SaveSurveySlugs,
  saved: readonly string[] | undefined = SAVED,
) =>
  renderHook(
    ({ slugs }: { slugs: readonly string[] | undefined }) =>
      useAdminQuizSlugs("s1", slugs, save),
    { initialProps: { slugs: saved } },
  );

describe("useAdminQuizSlugs()", () => {
  describe("given the slugs of the quiz", () => {
    it("shows them, not saving and with no failure", () => {
      const { result } = setup(vi.fn<SaveSurveySlugs>());

      expect(result.current.slugs).toEqual(["woda"]);
      expect(result.current.isSaving).toBe(false);
      expect(result.current.failure).toBeUndefined();
    });
  });

  describe("given a quiz still being read", () => {
    it("shows no slugs", () => {
      const { result } = renderHook(() =>
        useAdminQuizSlugs("s1", undefined, vi.fn<SaveSurveySlugs>()),
      );

      expect(result.current.slugs).toEqual([]);
    });
  });

  describe("when the slugs are changed", () => {
    it("saves the whole list, shows it once the API keeps it, and says it was saved", async () => {
      const { save, answer } = createPendingSave();
      const { result } = setup(save);
      let saving: Promise<boolean> = Promise.resolve(false);

      act(() => {
        saving = result.current.change(["woda", "deszcz"]);
      });

      expect(save).toHaveBeenCalledWith("s1", ["woda", "deszcz"]);
      expect(result.current.isSaving).toBe(true);
      expect(result.current.slugs).toEqual(["woda"]);

      await act(async () =>
        answer({ kind: "saved", slugs: ["woda", "deszcz"] }),
      );

      expect(result.current.slugs).toEqual(["woda", "deszcz"]);
      expect(result.current.isSaving).toBe(false);
      await expect(saving).resolves.toBe(true);
    });
  });

  describe("when a change is asked for while a save runs", () => {
    it("does not send it", async () => {
      const { save, answer } = createPendingSave();
      const { result } = setup(save);

      act(() => {
        void result.current.change(["woda", "deszcz"]);
      });

      let second: Promise<boolean> = Promise.resolve(true);

      act(() => {
        second = result.current.change([]);
      });

      await expect(second).resolves.toBe(false);
      expect(save).toHaveBeenCalledTimes(1);

      await act(async () => answer({ kind: "saved", slugs: ["woda"] }));
    });
  });

  describe("given a save the API refuses", () => {
    it("keeps the slugs last saved and the failure until the next change", async () => {
      const { save, answer } = createPendingSave();
      const { result } = setup(save);
      let saving: Promise<boolean> = Promise.resolve(true);

      act(() => {
        saving = result.current.change(["woda", "deszcz"]);
      });
      await act(async () => answer({ kind: "taken", slugs: ["deszcz"] }));

      expect(result.current.slugs).toEqual(["woda"]);
      expect(result.current.failure).toEqual({
        kind: "taken",
        slugs: ["deszcz"],
      });
      await expect(saving).resolves.toBe(false);

      act(() => {
        void result.current.change([]);
      });

      expect(result.current.failure).toBeUndefined();

      await act(async () => answer({ kind: "saved", slugs: [] }));

      expect(result.current.slugs).toEqual([]);
    });
  });

  describe("when the quiz is read again while a save runs", () => {
    it("shows the new reading and ignores the old save", async () => {
      const { save, answer } = createPendingSave();
      const { result, rerender } = setup(save);
      let saving: Promise<boolean> = Promise.resolve(true);

      act(() => {
        saving = result.current.change(["woda", "deszcz"]);
      });

      rerender({ slugs: ["inny"] });

      expect(result.current.slugs).toEqual(["inny"]);
      expect(result.current.isSaving).toBe(false);

      await act(async () =>
        answer({ kind: "saved", slugs: ["woda", "deszcz"] }),
      );

      expect(result.current.slugs).toEqual(["inny"]);
      await expect(saving).resolves.toBe(false);
    });
  });
});

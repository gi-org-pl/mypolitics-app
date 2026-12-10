import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { SurveyTagsOutcome } from "@/types/admin";

import { type SaveSurveyTags, useAdminQuizTags } from "./useAdminQuizTags";

const SAVED = ["history"];

// A save that answers when the test lets it, so what is shown while it runs
// can be read.
const createPendingSave = () => {
  const answers: ((outcome: SurveyTagsOutcome) => void)[] = [];
  const save = vi.fn<SaveSurveyTags>(
    () => new Promise((resolve) => answers.push(resolve)),
  );

  return {
    save,
    answer: (outcome: SurveyTagsOutcome) => answers.shift()?.(outcome),
  };
};

const setup = (
  save: SaveSurveyTags,
  saved: readonly string[] | undefined = SAVED,
) =>
  renderHook(
    ({ tags }: { tags: readonly string[] | undefined }) =>
      useAdminQuizTags("s1", tags, save),
    { initialProps: { tags: saved } },
  );

describe("useAdminQuizTags()", () => {
  describe("given the tags of the quiz", () => {
    it("shows them and no failure", () => {
      const { result } = setup(vi.fn<SaveSurveyTags>());

      expect(result.current.tags).toEqual(["history"]);
      expect(result.current.failure).toBeUndefined();
    });
  });

  describe("given a quiz still being read", () => {
    it("shows no tags", () => {
      const { result } = renderHook(() =>
        useAdminQuizTags("s1", undefined, vi.fn<SaveSurveyTags>()),
      );

      expect(result.current.tags).toEqual([]);
    });
  });

  describe("when a tag is added", () => {
    it("shows it at once, saves the whole list and shows what the API keeps", async () => {
      const { save, answer } = createPendingSave();
      const { result } = setup(save);

      act(() => result.current.toggle("culture"));

      expect(result.current.tags).toEqual(["history", "culture"]);
      expect(save).toHaveBeenCalledWith("s1", ["history", "culture"]);

      await act(async () =>
        answer({ kind: "saved", tags: ["culture", "history"] }),
      );

      expect(result.current.tags).toEqual(["culture", "history"]);
    });
  });

  describe("when a tag is taken off", () => {
    it("saves the list without it", async () => {
      const save = vi.fn<SaveSurveyTags>(async (_, tags) => ({
        kind: "saved",
        tags: [...tags],
      }));
      const { result } = setup(save);

      await act(async () => result.current.toggle("history"));

      expect(save).toHaveBeenCalledWith("s1", []);
      expect(result.current.tags).toEqual([]);
    });
  });

  describe("when tags are toggled while a save runs", () => {
    it("sends the last list once the save is done", async () => {
      const { save, answer } = createPendingSave();
      const { result } = setup(save);

      act(() => result.current.toggle("culture"));
      act(() => result.current.toggle("world"));
      act(() => result.current.toggle("economy"));

      expect(save).toHaveBeenCalledTimes(1);
      expect(result.current.tags).toEqual([
        "history",
        "culture",
        "world",
        "economy",
      ]);

      await act(async () =>
        answer({ kind: "saved", tags: ["history", "culture"] }),
      );

      expect(save).toHaveBeenCalledTimes(2);
      expect(save).toHaveBeenLastCalledWith("s1", [
        "history",
        "culture",
        "world",
        "economy",
      ]);
      expect(result.current.tags).toEqual([
        "history",
        "culture",
        "world",
        "economy",
      ]);

      await act(async () =>
        answer({
          kind: "saved",
          tags: ["history", "culture", "world", "economy"],
        }),
      );

      expect(save).toHaveBeenCalledTimes(2);
    });
  });

  describe("given a save that fails", () => {
    it("puts back the tags last saved and keeps the failure until the next toggle", async () => {
      const save = vi
        .fn<SaveSurveyTags>()
        .mockResolvedValueOnce({ kind: "failed" })
        .mockResolvedValueOnce({ kind: "saved", tags: ["history", "world"] });
      const { result } = setup(save);

      await act(async () => result.current.toggle("culture"));

      expect(result.current.tags).toEqual(["history"]);
      expect(result.current.failure).toEqual({ kind: "failed" });

      await act(async () => result.current.toggle("world"));

      expect(save).toHaveBeenLastCalledWith("s1", ["history", "world"]);
      expect(result.current.failure).toBeUndefined();
      expect(result.current.tags).toEqual(["history", "world"]);
    });
  });

  describe("given as many tags as the API keeps", () => {
    const FULL = [
      "elections",
      "european-union",
      "local-government",
      "economy",
      "society",
      "worldview",
      "ecology",
      "education",
      "world",
      "history",
    ];

    it("adds no more, but takes one off", async () => {
      const save = vi.fn<SaveSurveyTags>(async (_, tags) => ({
        kind: "saved",
        tags: [...tags],
      }));
      const { result } = setup(save, FULL);

      act(() => result.current.toggle("culture"));

      expect(save).not.toHaveBeenCalled();
      expect(result.current.tags).toHaveLength(10);

      await act(async () => result.current.toggle("history"));

      expect(save).toHaveBeenCalledWith("s1", FULL.slice(0, 9));
    });
  });

  describe("when the quiz is read again", () => {
    it("starts over from the tags of the new reading", async () => {
      const { save, answer } = createPendingSave();
      const { result, rerender } = setup(save);

      act(() => result.current.toggle("culture"));
      rerender({ tags: ["world"] });

      await waitFor(() => expect(result.current.tags).toEqual(["world"]));

      await act(async () =>
        answer({ kind: "saved", tags: ["history", "culture"] }),
      );

      expect(result.current.tags).toEqual(["world"]);
    });
  });
});

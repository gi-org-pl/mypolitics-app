import { renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { makeSurveyPublic } from "@/services/admin/client/makeSurveyPublic";
import { setSurveyTags } from "@/services/admin/client/setSurveyTags";

import { useSaveQuizTags } from "./useSaveQuizTags";

vi.mock("@/services/admin/client/makeSurveyPublic");
vi.mock("@/services/admin/client/setSurveyTags");

const onPublic = vi.fn();

const setup = (canMakePublic: boolean) =>
  renderHook(() => useSaveQuizTags(canMakePublic, onPublic)).result.current;

describe("useSaveQuizTags()", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(makeSurveyPublic).mockResolvedValue({ kind: "public" });
    vi.mocked(setSurveyTags).mockImplementation(async (_, __, tags) => ({
      kind: "saved",
      tags: [...tags],
    }));
  });

  describe("given a quiz that is not public and an account that may change it", () => {
    it("makes it public before it saves a special tag", async () => {
      const save = setup(true);

      await expect(save("s1", ["politics", "listing"])).resolves.toEqual({
        kind: "saved",
        tags: ["politics", "listing"],
      });
      expect(makeSurveyPublic).toHaveBeenCalledWith(expect.anything(), "s1");
      expect(onPublic).toHaveBeenCalledTimes(1);
      expect(
        vi.mocked(makeSurveyPublic).mock.invocationCallOrder[0],
      ).toBeLessThan(vi.mocked(setSurveyTags).mock.invocationCallOrder[0]);
    });

    it("leaves it as it is when only topics are saved", async () => {
      await setup(true)("s1", ["politics"]);

      expect(makeSurveyPublic).not.toHaveBeenCalled();
      expect(onPublic).not.toHaveBeenCalled();
      expect(setSurveyTags).toHaveBeenCalledWith(expect.anything(), "s1", [
        "politics",
      ]);
    });
  });

  describe("given a tag that puts the quiz in no place", () => {
    it("leaves a quiz open by its link only as it is", async () => {
      await setup(true)("s1", ["no-research-probe"]);

      expect(makeSurveyPublic).not.toHaveBeenCalled();
      expect(setSurveyTags).toHaveBeenCalledTimes(1);
    });
  });

  describe("given the change of visibility refused", () => {
    it("saves no tag and gives the failure", async () => {
      vi.mocked(makeSurveyPublic).mockResolvedValue({ kind: "failed" });

      await expect(setup(true)("s1", ["listing"])).resolves.toEqual({
        kind: "failed",
      });
      expect(setSurveyTags).not.toHaveBeenCalled();
      expect(onPublic).not.toHaveBeenCalled();
    });
  });

  describe("given a public quiz, or an account that may not change it", () => {
    it("only saves the tags", async () => {
      await setup(false)("s1", ["listing"]);

      expect(makeSurveyPublic).not.toHaveBeenCalled();
      expect(setSurveyTags).toHaveBeenCalledTimes(1);
    });
  });
});

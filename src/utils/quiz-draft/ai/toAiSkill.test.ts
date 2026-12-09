import { describe, expect, it } from "vitest";

import { AI_SKILL_DESCRIPTION, AI_SKILL_NAME } from "@/constants/ai-authoring";

import { toAiSkill } from "./toAiSkill";

describe("toAiSkill()", () => {
  describe("given the instruction", () => {
    const skill = toAiSkill("# Tworzenie quizu\n\nTreść.");

    it("opens with the front matter of a skill: its name and description", () => {
      expect(skill.split("\n").slice(0, 4)).toEqual([
        "---",
        `name: ${AI_SKILL_NAME}`,
        `description: ${JSON.stringify(AI_SKILL_DESCRIPTION)}`,
        "---",
      ]);
    });

    it("carries the instruction as it is after the front matter", () => {
      expect(skill.endsWith("---\n\n# Tworzenie quizu\n\nTreść.")).toBe(true);
    });
  });

  describe("given the skill format's rules", () => {
    it("has a name of lowercase letters, digits and hyphens", () => {
      expect(AI_SKILL_NAME).toMatch(/^[a-z\d-]{1,64}$/);
    });

    it("has a description short enough for assistants that cap it", () => {
      expect(AI_SKILL_DESCRIPTION.length).toBeLessThanOrEqual(1024);
    });
  });
});

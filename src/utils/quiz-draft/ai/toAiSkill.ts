import { AI_SKILL_DESCRIPTION, AI_SKILL_NAME } from "@/constants/ai-authoring";

// The instruction as a skill (`SKILL.md`): the same text under the front
// matter that tells an assistant what the skill is and when to use it, so
// that the skill and the copied instruction never differ. The values are
// written as JSON strings, which YAML reads as they are.
export const toAiSkill = (instruction: string): string =>
  [
    "---",
    `name: ${AI_SKILL_NAME}`,
    `description: ${JSON.stringify(AI_SKILL_DESCRIPTION)}`,
    "---",
    "",
    instruction,
  ].join("\n");

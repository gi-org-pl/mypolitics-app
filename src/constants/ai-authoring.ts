import type { QuizDraftEntity } from "@/types/quiz-draft";

// The longest reply the editor reads, in characters. A quiz at every soft
// limit of the editor fits several times over; a longer text is refused
// before it is parsed.
export const AI_REPLY_MAX_LENGTH = 1_000_000;

// The longest piece of a reply a problem quotes back.
export const AI_REPLY_QUOTE_LENGTH = 60;

// The keys a reply may write, per entity - what the instruction describes,
// and nothing else: images, links and avatars are added and checked by a
// person in the editor, and what only the team sets (`official`) is never
// taken from a reply. A key of the key tables that is not here is skipped.
// Every key here must be in the key tables and in the instruction; a unit
// test holds the three together.
export const AI_KEYS: Record<QuizDraftEntity, readonly string[]> = {
  quiz: ["title", "description"],
  orientation: [
    "name",
    "description",
    "fullDescription",
    "color",
    "avatar.emoji",
  ],
  category: ["name", "importance"],
  question: ["text", "explanation"],
  answer: ["text", "step", "weight"],
  axis: ["name", "description"],
};

// The language of a reply that names none.
export const AI_DEFAULT_LANGUAGE = "pl";

// The default kinds of what a reply leaves without one.
export const AI_DEFAULT_KINDS = {
  orientation: "other",
  question: "single",
  axis: "regular",
} as const;

// The skill: the instruction under the front matter assistants read to know
// when to use it. The name follows the skill format: lowercase letters,
// digits and hyphens.
export const AI_SKILL_NAME = "mypolitics-quiz";

export const AI_SKILL_DESCRIPTION =
  "Prowadzi rozmowę o nowym quizie myPolitics krok po kroku i zapisuje go w formacie edytora quizów (JSON do wklejenia na mypolitics.pl/editor/new). Użyj, gdy ktoś chce stworzyć quiz, test poglądów, kompas albo ranking orientacji dla myPolitics.";

export const AI_SKILL_FILE_NAME = "SKILL.md";

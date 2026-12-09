import { QUIZ_DRAFT_SCHEMA_VERSION } from "@/constants/quiz-draft";
import type {
  AiReplyContext,
  AiReplyProblem,
  AiReplyRead,
} from "@/types/ai-authoring";
import type { DraftList } from "@/types/quiz-draft";
import { isRecord } from "@/utils/object/isRecord";
import { readQuizDraft } from "@/utils/quiz-draft/read/readQuizDraft";

import { collectAiIds } from "./collectAiIds";
import { quoteReplyValue } from "./quoteReplyValue";
import { readAiAxis } from "./readAiAxis";
import { readAiCategory } from "./readAiCategory";
import { readAiKeys } from "./readAiKeys";
import { readAiLanguages } from "./readAiLanguages";
import { readAiModule } from "./readAiModule";
import { readAiOrientation } from "./readAiOrientation";
import { readAiQuestion } from "./readAiQuestion";

const LISTS: readonly DraftList[] = [
  "orientations",
  "categories",
  "questions",
  "axes",
  "resultModules",
];

// A quiz as an AI assistant writes it - the quiz draft with readable ids and
// without what only the app keeps - as a new draft: every id a new one,
// positions from the order of the lists, the status a draft's. Problems are
// collected over the whole quiz, so that all of them can be fixed at once;
// with any, nothing is answered but them.
export const readAiDocument = (
  input: unknown,
  createId: () => string,
): AiReplyRead => {
  const fail = (problems: AiReplyProblem[]): AiReplyRead => ({
    ok: false,
    problems,
  });

  if (!isRecord(input) || !LISTS.some((list) => list in input)) {
    return fail([{ code: "not-a-quiz" }]);
  }

  const version = input.schemaVersion;

  if (version !== undefined && version !== QUIZ_DRAFT_SCHEMA_VERSION) {
    return fail([
      typeof version === "number" && version > QUIZ_DRAFT_SCHEMA_VERSION
        ? { code: "newer-version", value: quoteReplyValue(version) }
        : {
            code: "invalid-field",
            field: "schemaVersion",
            value: quoteReplyValue(version),
          },
    ]);
  }

  const problems: AiReplyProblem[] = [];
  const list = (name: DraftList): unknown[] => {
    const items = input[name] ?? [];

    if (Array.isArray(items)) return items;

    problems.push({
      code: "not-a-quiz",
      field: name,
      value: quoteReplyValue(items),
    });

    return [];
  };
  const orientations = list("orientations");
  const categories = list("categories");
  const axes = list("axes");
  const languages = readAiLanguages(input.languages, problems);
  const context: AiReplyContext = {
    ids: {
      orientations: collectAiIds(
        orientations,
        "orientations",
        createId,
        problems,
      ),
      categories: collectAiIds(categories, "categories", createId, problems),
      axes: collectAiIds(axes, "axes", createId, problems),
    },
    lang: languages.default,
    problems,
    skipped: { count: 0 },
    createId,
  };
  const read = <Item>(
    items: unknown[],
    readItem: (
      item: unknown,
      index: number,
      context: AiReplyContext,
    ) => Item | undefined,
  ): Item[] =>
    items
      .map((item, index) => readItem(item, index, context))
      .filter((item): item is Item => item !== undefined);
  const draft = {
    schemaVersion: QUIZ_DRAFT_SCHEMA_VERSION,
    id: createId(),
    revision: 0,
    status: "draft" as const,
    languages,
    ...readAiKeys("quiz", input, undefined, context),
    assets: [],
    orientations: read(orientations, readAiOrientation),
    categories: read(categories, readAiCategory),
    questions: read(list("questions"), readAiQuestion),
    axes: read(axes, readAiAxis),
    resultModules: read(list("resultModules"), readAiModule),
  };

  if (problems.length > 0) return fail(problems);

  // What the reply became is read as any stored draft is: whatever this
  // reader let through and the draft does not take is refused here.
  const stored = readQuizDraft(draft);

  return stored.ok
    ? { ok: true, draft: stored.draft, skipped: context.skipped.count }
    : fail([{ code: "not-a-quiz" }]);
};

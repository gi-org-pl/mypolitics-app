import { QUIZ_DRAFT_SCHEMA_VERSION } from "@/constants/quiz-draft";
import type {
  QuizDraftMigrations,
  QuizDraftReadResult,
} from "@/types/quiz-draft";
import { readQuizDraft } from "@/utils/quiz-draft/read/readQuizDraft";
import { QUIZ_DRAFT_MIGRATIONS } from "./quizDraftMigrations";

const readVersion = (input: unknown): unknown =>
  typeof input === "object" && input !== null && "schemaVersion" in input
    ? input.schemaVersion
    : undefined;

// Opens a stored or imported document of any version this app knows. An older
// document goes through every migration step in order, from its version to the
// current one, and is then read like a current one. A document newer than the
// app is never read, so it is never saved over: the caller keeps it as it is.
export const migrateQuizDraft = (
  input: unknown,
  migrations: QuizDraftMigrations = QUIZ_DRAFT_MIGRATIONS,
  currentVersion: number = QUIZ_DRAFT_SCHEMA_VERSION,
): QuizDraftReadResult => {
  const version = readVersion(input);

  if (
    typeof version !== "number" ||
    !Number.isInteger(version) ||
    version < 0
  ) {
    return { ok: false, error: "not-a-draft" };
  }

  if (version > currentVersion) {
    return { ok: false, error: "newer-version", version };
  }

  let document: unknown = input;

  for (let step = version; step < currentVersion; step += 1) {
    const migrate = migrations[step];

    if (!migrate) {
      return { ok: false, error: "migration-failed", version };
    }

    try {
      document = { ...migrate(document), schemaVersion: step + 1 };
    } catch {
      return { ok: false, error: "migration-failed", version };
    }
  }

  return readQuizDraft(document);
};

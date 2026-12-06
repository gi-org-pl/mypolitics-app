import type { Survey, SurveySession } from "@/types/survey";

const INDENT = 2;

// The answers of a session as text to copy: the survey they belong to and
// every entry, a skip as an entry with no answer. `parseAnswerEntries` reads
// it back.
export const toAnswersJson = (
  survey: Pick<Survey, "id">,
  session: Pick<SurveySession, "entries">,
): string =>
  JSON.stringify(
    { surveyId: survey.id, answers: session.entries },
    null,
    INDENT,
  );

import type { AnswerListItem } from "@/components/editor/AnswerList/AnswerList.types";
import type { QuestionDraft } from "@/types/quiz-draft";
import { getAnswerWeight } from "@/utils/quiz-draft/answers/getAnswerWeight";
import { readConfig } from "@/utils/quiz-draft/keys/readConfig";
import { readCopy } from "@/utils/quiz-draft/keys/readCopy";

// The answers of a question in their order, as its Odpowiedzi rows show
// them, in the language the editor edits.
export const toAnswerListItems = (
  question: QuestionDraft,
  lang: string,
): AnswerListItem[] =>
  question.answers.map((answer) => {
    const step = readConfig("answer", answer.config, "step");

    return {
      id: answer.id,
      text: readCopy(answer.copies, "text", lang, lang) ?? "",
      step: typeof step === "string" ? step : null,
      weight: getAnswerWeight(answer),
    };
  });

import type { Copy, QuizDraft } from "@/types/quiz-draft";

const withoutLanguage = <Item extends { copies: Copy[] }>(
  item: Item,
  code: string,
): Item => ({
  ...item,
  copies: item.copies.filter(({ lang }) => lang !== code),
});

// Removes a language from the quiz with every text written in it: the
// quiz's, its orientations', categories', questions', answers' and axes',
// and the translations kept in its result modules. The default language
// cannot be removed; a language the quiz does not have changes nothing.
export const removeLanguage = (draft: QuizDraft, code: string): QuizDraft => {
  if (
    code === draft.languages.default ||
    !draft.languages.supported.includes(code)
  ) {
    return draft;
  }

  return {
    ...withoutLanguage(draft, code),
    languages: {
      ...draft.languages,
      supported: draft.languages.supported.filter((each) => each !== code),
    },
    orientations: draft.orientations.map((item) => withoutLanguage(item, code)),
    categories: draft.categories.map((item) => withoutLanguage(item, code)),
    axes: draft.axes.map((item) => withoutLanguage(item, code)),
    questions: draft.questions.map((question) => ({
      ...withoutLanguage(question, code),
      answers: question.answers.map((answer) => withoutLanguage(answer, code)),
    })),
    resultModules: draft.resultModules.map((module) => ({
      ...module,
      values: module.values.map((entry) => {
        if (typeof entry.value !== "object") return entry;

        return {
          ...entry,
          value: Object.fromEntries(
            Object.entries(entry.value).filter(([lang]) => lang !== code),
          ),
        };
      }),
    })),
  };
};

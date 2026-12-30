import { useLingui } from "@lingui/react/macro";
import { useEffect, useMemo, useState } from "react";

import type { DraftSummary, QuizDraftStore } from "@/types/draft-store";
import { readQuizText } from "@/utils/quiz-catalogue/readQuizText";
import {
  createReadySampleQuiz,
  SAMPLE_QUIZ_TITLE,
} from "@/utils/quiz-draft/sampleQuiz";
import { useQuizCatalogue } from "@/utils/quiz-list/useQuizCatalogue";

import type { StartSource } from "../EditorStart.types";

// What "Z innego quizu" offers, in this order: the sample quiz, the drafts
// of this browser (newest first, as the store lists them) and the quizzes of
// the app's lists. A store that cannot list its drafts, and an API that does
// not list its quizzes, leave them out.
export const useStartSources = (
  store: Pick<QuizDraftStore, "list">,
): StartSource[] => {
  const { t, i18n } = useLingui();
  const [drafts, setDrafts] = useState<DraftSummary[]>([]);
  const { quizzes } = useQuizCatalogue();

  useEffect(() => {
    let isActive = true;

    store.list().then(
      (list) => {
        if (isActive) setDrafts(list);
      },
      () => undefined,
    );

    return () => {
      isActive = false;
    };
  }, [store]);

  return useMemo(() => {
    const sample = createReadySampleQuiz();

    return [
      {
        key: "sample",
        kind: "sample",
        ref: sample.id,
        title: t`Przykładowy quiz: ${SAMPLE_QUIZ_TITLE}`,
        counts: {
          questions: sample.questions.length,
          orientations: sample.orientations.length,
          axes: sample.axes.length,
        },
      },
      ...drafts.map(
        (draft): StartSource => ({
          key: `draft:${draft.id}`,
          kind: "draft",
          ref: draft.id,
          title: draft.title?.trim() || t`Bez tytułu`,
          counts: {
            questions: draft.questionCount,
            orientations: draft.orientationCount,
          },
        }),
      ),
      ...quizzes.flatMap(({ slug, projectId, name }): StartSource[] =>
        projectId
          ? [
              {
                key: `quiz:${slug}`,
                kind: "quiz",
                ref: projectId,
                title: readQuizText(name, i18n),
              },
            ]
          : [],
      ),
    ];
  }, [drafts, quizzes, t, i18n]);
};

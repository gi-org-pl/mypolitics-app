import { useLingui } from "@lingui/react/macro";
import { useEffect, useMemo, useState } from "react";

import { QUIZ_HEADS } from "@/constants/page-heads";
import { QUIZ_PROJECT_IDS } from "@/constants/quiz";
import type { DraftSummary, QuizDraftStore } from "@/types/draft-store";
import {
  createReadySampleQuiz,
  SAMPLE_QUIZ_TITLE,
} from "@/utils/quiz-draft/sampleQuiz";

import type { StartSource } from "../EditorStart.types";

// What "Z innego quizu" offers, in this order: the sample quiz, the drafts
// of this browser (newest first, as the store lists them) and the app's
// public quizzes. A store that cannot list its drafts leaves them out.
export const useStartSources = (
  store: Pick<QuizDraftStore, "list">,
): StartSource[] => {
  const { t, i18n } = useLingui();
  const [drafts, setDrafts] = useState<DraftSummary[]>([]);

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
      ...Object.entries(QUIZ_PROJECT_IDS).map(
        ([slug, projectId]): StartSource => ({
          key: `quiz:${slug}`,
          kind: "quiz",
          ref: projectId,
          title: QUIZ_HEADS[slug] ? i18n._(QUIZ_HEADS[slug].title) : slug,
        }),
      ),
    ];
  }, [drafts, t, i18n]);
};

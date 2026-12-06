import { Button } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";
import { useId } from "react";
import { useStore } from "zustand";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import type { PreviewQuestionsProps } from "./PreviewQuestions.types";
import { getCurrentQuestionIndex } from "./utils/getCurrentQuestionIndex";

// The questions of the run beside the questionnaire, on a computer only: the
// one on screen is marked, so the author knows where they are in the quiz,
// and "Pokaż wyniki" shows the result of the answers given so far without
// going through the rest.
export const PreviewQuestions = ({
  survey,
  store,
  onShowResult,
}: PreviewQuestionsProps) => {
  const titleId = useId();
  const current = useStore(store, getCurrentQuestionIndex);

  return (
    <aside
      aria-labelledby={titleId}
      className="hidden w-92 shrink-0 flex-col gap-4 rounded-2xl bg-white p-4 md:flex"
    >
      <h2
        id={titleId}
        className="flex items-center gap-2 text-base leading-5 font-bold text-gi-primary"
      >
        <Trans>Pytania</Trans>
        <span className="font-medium text-gi-dark-gray">
          {survey.questions.length}
        </span>
      </h2>
      <ol className="flex flex-col gap-1">
        {survey.questions.map((question, index) => (
          <li
            key={question.id}
            aria-current={index === current ? "step" : undefined}
            className={`flex gap-3 rounded-xl px-3 py-2 text-sm leading-4.5 text-gi-primary ${index === current ? "bg-gi-ash font-bold" : "font-medium"}`}
          >
            <span
              aria-hidden
              className="w-3 shrink-0 font-bold text-gi-dark-gray"
            >
              {index + 1}
            </span>
            <span className="min-w-0 break-words">{question.text}</span>
          </li>
        ))}
      </ol>
      <Button
        type="outlined"
        variant="primary"
        onClick={onShowResult}
        className={`h-12 w-full border-gi-dark-ash bg-white text-base leading-4.75 font-bold text-gi-primary ${FOCUS_CLASS_NAME}`}
      >
        <Trans>Pokaż wyniki</Trans>
      </Button>
    </aside>
  );
};

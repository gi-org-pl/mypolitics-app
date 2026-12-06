import { useState } from "react";

import { FILL_SCOPES, RANDOM_FILL_SOURCE } from "@/constants/debug";
import type { FillScope } from "@/types/debug";
import { isOneOf } from "@/utils/array/isOneOf";
import { toAnswerPicker } from "@/utils/survey/debug/toAnswerPicker";

import type { SurveyDebugFillProps } from "../SurveyDebugFill.types";

interface FillForm {
  source: string;
  setSource: (source: string) => void;
  scope: FillScope;
  setScope: (scope: string) => void; // anything but a scope is ignored
  questionNumber: string; // as typed
  setQuestionNumber: (questionNumber: string) => void;
  isQuestionNumberValid: boolean;
  fillToEnd: () => void;
  jumpToQuestion: () => void;
}

// The state of the auto-fill form: the source of the answers, the scope, and
// the number of the question to jump to. Filling to the end answers every
// question of the scope; a jump to question N answers the ones before it and
// leaves N open.
export const useFillForm = (
  questionCount: number,
  onFill: SurveyDebugFillProps["onFill"],
): FillForm => {
  const [source, setSource] = useState<string>(RANDOM_FILL_SOURCE);
  const [scope, setScope] = useState<FillScope>("remaining");
  const [questionNumber, setQuestionNumber] = useState("");
  const number = Number(questionNumber);
  const isQuestionNumberValid =
    questionNumber.trim() !== "" &&
    Number.isInteger(number) &&
    number >= 1 &&
    number <= questionCount;

  return {
    source,
    setSource,
    scope,
    setScope: (id) => {
      if (isOneOf(FILL_SCOPES, id)) setScope(id);
    },
    questionNumber,
    setQuestionNumber,
    isQuestionNumberValid,
    fillToEnd: () => onFill(toAnswerPicker(source), scope),
    jumpToQuestion: () => {
      if (isQuestionNumberValid) {
        onFill(toAnswerPicker(source), scope, number - 1);
      }
    },
  };
};

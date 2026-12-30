import type { MessageDescriptor } from "@lingui/core";
import { type FormEvent, useState } from "react";

import type { QuizSlugProblem } from "@/types/quiz-slugs";
import { getQuizSlugProblem } from "@/utils/quiz-slugs/getQuizSlugProblem";
import type { AdminQuizSlugAddProps } from "../AdminQuizSlugAdd.types";
import { toSlugProblemMessage } from "./toSlugProblemMessage";

// The text of the add field, empty at first and kept in lower case, and what keeps it from
// being added. A submit sends the trimmed slug when nothing does and no save
// runs, and empties the field once the API keeps it.
export const useSlugAddField = ({
  slugs,
  isSaving,
  onAdd,
}: AdminQuizSlugAddProps): {
  value: string;
  problem?: QuizSlugProblem;
  problemMessage?: MessageDescriptor;
  change: (value: string) => void;
  submit: (event: FormEvent<HTMLFormElement>) => void;
} => {
  const [value, setValue] = useState("");
  const slug = value.trim();
  const problem = getQuizSlugProblem(slug, slugs);

  return {
    value,
    problem,
    problemMessage: problem && toSlugProblemMessage(problem),
    change: (next) => setValue(next.toLowerCase()),
    submit: (event) => {
      event.preventDefault();

      if (problem || isSaving) return;

      void onAdd(slug).then((isSaved) => {
        if (isSaved) setValue("");
      });
    },
  };
};

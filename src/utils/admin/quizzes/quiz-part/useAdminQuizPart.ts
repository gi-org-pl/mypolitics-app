import { useCallback } from "react";
import { useSearchParams } from "react-router";

import {
  ADMIN_QUIZ_PART_PARAM,
  ADMIN_QUIZ_PARTS,
  DEFAULT_ADMIN_QUIZ_PART,
} from "@/constants/admin-quiz-view";
import type { AdminQuizPart } from "@/types/admin-quiz-view";

// The open part of a quiz, kept in the address as `?view=`, which is left out
// for the default part. A change replaces the address, so that "back" leaves
// the quiz, and keeps the scroll.
export const useAdminQuizPart = (): [
  AdminQuizPart,
  (part: AdminQuizPart) => void,
] => {
  const [params, setParams] = useSearchParams();
  const named = params.get(ADMIN_QUIZ_PART_PARAM);
  const part =
    ADMIN_QUIZ_PARTS.find(({ value }) => value === named)?.value ??
    DEFAULT_ADMIN_QUIZ_PART;

  const setPart = useCallback(
    (next: AdminQuizPart) =>
      setParams(
        (current) => {
          const updated = new URLSearchParams(current);

          if (next === DEFAULT_ADMIN_QUIZ_PART)
            updated.delete(ADMIN_QUIZ_PART_PARAM);
          else updated.set(ADMIN_QUIZ_PART_PARAM, next);

          return updated;
        },
        { replace: true, preventScrollReset: true },
      ),
    [setParams],
  );

  return [part, setPart];
};

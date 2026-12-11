import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import { MAX_QUIZ_SLUGS, QUIZ_SLUG_MAX_LENGTH } from "@/constants/quiz-slugs";
import type { QuizSlugProblem } from "@/types/quiz-slugs";

// What the add field says of a slug it cannot add. An empty field says
// nothing: its button is off.
export const toSlugProblemMessage = (
  problem: QuizSlugProblem,
): MessageDescriptor | undefined => {
  switch (problem) {
    case "empty":
      return undefined;
    case "too-long":
      return msg`Adres może mieć najwyżej ${QUIZ_SLUG_MAX_LENGTH} znaków.`;
    case "format":
      return msg`Użyj małych liter bez polskich znaków, cyfr i pojedynczych myślników między słowami.`;
    case "reserved":
      return msg`Tego adresu nie można użyć.`;
    case "app":
      return msg`Pod tym adresem jest już quiz myPolitics.`;
    case "duplicate":
      return msg`Quiz ma już ten adres.`;
    case "limit":
      return msg`Quiz może mieć najwyżej ${MAX_QUIZ_SLUGS} adresów.`;
  }
};

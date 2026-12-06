import { Plural, Trans } from "@lingui/react/macro";

import { isBlank } from "@/utils/text/isBlank";

import type { QuestionDeleteDescriptionProps } from "./QuestionDeleteDescription.types";

// What deleting a question does, in the confirmation: its text in quotes,
// then that its answers and their matching go with it.
export const QuestionDeleteDescription = ({
  text,
  answerCount,
}: QuestionDeleteDescriptionProps) => (
  <>
    {!isBlank(text) && <>„{text.trim()}” </>}
    {answerCount === 0 ? (
      <Trans>Nie ma jeszcze odpowiedzi.</Trans>
    ) : (
      <Plural
        value={answerCount}
        one="Zniknie razem z # odpowiedzią i jej dopasowaniem."
        few="Zniknie razem z # odpowiedziami i ich dopasowaniem."
        many="Zniknie razem z # odpowiedziami i ich dopasowaniem."
        other="Zniknie razem z # odpowiedzi i ich dopasowaniem."
      />
    )}
  </>
);

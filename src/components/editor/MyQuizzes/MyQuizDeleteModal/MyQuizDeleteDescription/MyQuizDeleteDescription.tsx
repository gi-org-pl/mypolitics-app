import { Plural, Trans } from "@lingui/react/macro";

import type { MyQuizDeleteDescriptionProps } from "./MyQuizDeleteDescription.types";

// What goes with a deleted draft: its questions and results, counted, or -
// for a draft with none of one of them yet - only that it leaves this
// device. A copy on the account goes too, taken back from review first.
export const MyQuizDeleteDescription = ({
  questionCount,
  orientationCount,
  hasAccountCopy = false,
  isInReview = false,
}: MyQuizDeleteDescriptionProps) => (
  <>
    {questionCount > 0 && orientationCount > 0 ? (
      <Trans>
        <Plural
          value={questionCount}
          one="# pytanie"
          few="# pytania"
          many="# pytań"
          other="# pytania"
        />{" "}
        i{" "}
        <Plural
          value={orientationCount}
          one="# wynik"
          few="# wyniki"
          many="# wyników"
          other="# wyniku"
        />{" "}
        zostaną usunięte z tego urządzenia.
      </Trans>
    ) : (
      <Trans>Szkic zostanie usunięty z tego urządzenia.</Trans>
    )}
    {hasAccountCopy && (
      <>
        {" "}
        {isInReview ? (
          <Trans>
            Zgłoszenie do sprawdzenia zostanie wycofane, a kopia na Twoim koncie
            usunięta.
          </Trans>
        ) : (
          <Trans>Zniknie też kopia na Twoim koncie.</Trans>
        )}
      </>
    )}
  </>
);

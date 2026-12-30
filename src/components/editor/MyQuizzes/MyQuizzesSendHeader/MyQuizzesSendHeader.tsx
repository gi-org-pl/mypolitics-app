import { Trans } from "@lingui/react/macro";

import {
  MY_QUIZZES_COUNT_CLASS_NAME,
  MY_QUIZZES_TITLE_CLASS_NAME,
} from "@/constants/my-quizzes";

import type { MyQuizzesSendHeaderProps } from "./MyQuizzesSendHeader.types";

// The top of the author's list while quizzes are chosen for review: what the
// choice is for and how many are chosen. While they are sent the bar at the
// bottom counts instead, and the line stays empty, so the list keeps still.
export const MyQuizzesSendHeader = ({
  titleRef,
  chosenCount,
  total,
  isSending,
}: MyQuizzesSendHeaderProps) => (
  <header className="flex min-w-0 flex-col gap-1.5">
    <h1 ref={titleRef} tabIndex={-1} className={MY_QUIZZES_TITLE_CLASS_NAME}>
      <Trans>Wyślij do sprawdzenia</Trans>
    </h1>
    <p className={MY_QUIZZES_COUNT_CLASS_NAME}>
      {!isSending && total > 0 && (
        <Trans>
          Zaznaczone: {chosenCount} z {total}
        </Trans>
      )}
    </p>
  </header>
);

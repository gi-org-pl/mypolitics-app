import { Button } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";

import { QuizGridSkeleton } from "@/components/shared/QuizGridSkeleton/QuizGridSkeleton";
import { TALL_BUTTON_CLASS_NAME } from "@/constants/button";
import { NOTICE_CARD_CLASS_NAME } from "@/constants/notice";

import type { QuizListPlaceholderProps } from "./QuizListPlaceholder.types";

// What stands in place of a list of quizzes that is not there: the shapes of
// its cards while it is read, and the way to read it again when it could not
// be.
export const QuizListPlaceholder = ({
  status,
  count,
  onRetry,
}: QuizListPlaceholderProps) => {
  if (status === "loading") {
    return (
      <div aria-busy="true">
        <QuizGridSkeleton count={count} />
      </div>
    );
  }

  return (
    <div role="alert" className={NOTICE_CARD_CLASS_NAME}>
      <p className="text-lg leading-[21px] font-bold">
        <Trans>Nie udało się wczytać quizów</Trans>
      </p>
      <Button
        type="primary"
        variant="primary"
        onClick={onRetry}
        className={TALL_BUTTON_CLASS_NAME}
      >
        <Trans>Spróbuj ponownie</Trans>
      </Button>
    </div>
  );
};

import { Button } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";

import { TALL_BUTTON_CLASS_NAME } from "@/constants/button";
import { NOTICE_CARD_CLASS_NAME } from "@/constants/notice";

import type { QuizListLoadErrorProps } from "./QuizListLoadError.types";

// The quizzes of a list could not be read: what happened, and the way to read
// them again.
export const QuizListLoadError = ({ onRetry }: QuizListLoadErrorProps) => (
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

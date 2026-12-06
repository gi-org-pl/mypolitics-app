import { Button } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";

import { TALL_BUTTON_CLASS_NAME } from "@/constants/button";
import { NOTICE_CARD_CLASS_NAME } from "@/constants/notice";
import { QUIZ_LANDING_CONTAINER_CLASS_NAME } from "@/constants/quiz-landing";

import type { QuizLandingLoadErrorProps } from "./QuizLandingLoadError.types";

// The quiz could not be read: the notice in the column of the page, announced
// when it appears, with a retry.
export const QuizLandingLoadError = ({
  onRetry,
}: QuizLandingLoadErrorProps) => (
  <div className={`${QUIZ_LANDING_CONTAINER_CLASS_NAME} py-8 md:py-16`}>
    <div role="alert" className={NOTICE_CARD_CLASS_NAME}>
      <div className="flex w-full flex-col gap-2">
        <h1 className="text-lg leading-[21px] font-bold">
          <Trans>Nie udało się wczytać quizu</Trans>
        </h1>
        <p>
          <Trans>Sprawdź połączenie z internetem i spróbuj ponownie.</Trans>
        </p>
      </div>
      <Button
        type="primary"
        variant="primary"
        onClick={onRetry}
        className={TALL_BUTTON_CLASS_NAME}
      >
        <Trans>Spróbuj ponownie</Trans>
      </Button>
    </div>
  </div>
);

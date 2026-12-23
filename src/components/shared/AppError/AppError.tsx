import { Button } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";

import {
  TALL_BUTTON_CLASS_NAME,
  TALL_OUTLINED_BUTTON_CLASS_NAME,
} from "@/constants/button";
import { NOTICE_CARD_CLASS_NAME } from "@/constants/notice";
import { PATHS } from "@/constants/paths";

import type { AppErrorProps } from "./AppError.types";

// The whole app could not be shown: the notice in place of the page,
// announced when it appears, with a retry and the way home. The way home is
// a plain link, so it opens a new document and nothing of the broken one,
// the router included, has to work.
export const AppError = ({ onRetry }: AppErrorProps) => (
  <main className="mx-auto box-content max-w-300 px-4 py-8 md:px-8 md:py-16">
    <div role="alert" className={NOTICE_CARD_CLASS_NAME}>
      <h1 className="text-lg leading-[21px] font-bold">
        <Trans>Coś poszło nie tak</Trans>
      </h1>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Button
          type="primary"
          variant="primary"
          onClick={onRetry}
          className={TALL_BUTTON_CLASS_NAME}
        >
          <Trans>Spróbuj ponownie</Trans>
        </Button>
        <Button
          asChild
          type="outlined"
          variant="primary"
          className={TALL_OUTLINED_BUTTON_CLASS_NAME}
        >
          <a href={PATHS.home}>
            <Trans>Strona główna</Trans>
          </a>
        </Button>
      </div>
    </div>
  </main>
);

import { Button } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";

import { TALL_BUTTON_CLASS_NAME } from "@/constants/button";
import { NOTICE_CARD_CLASS_NAME } from "@/constants/notice";

import type { AdminLoadErrorProps } from "./AdminLoadError.types";

// Something of the panel could not be read: the notice in its place,
// announced when it appears, with a retry.
export const AdminLoadError = ({ onRetry }: AdminLoadErrorProps) => (
  <div role="alert" className={NOTICE_CARD_CLASS_NAME}>
    <h2 className="text-lg leading-[21px] font-bold">
      <Trans>Nie udało się wczytać</Trans>
    </h2>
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

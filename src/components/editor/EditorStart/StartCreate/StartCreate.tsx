import { Button } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";

import { TALL_BUTTON_CLASS_NAME } from "@/constants/button";
import type { StartCreateProps } from "./StartCreate.types";

// "Utwórz szkic", the form's submit button, and under it why the last try
// did not create the draft.
export const StartCreate = ({
  isDisabled,
  isCreating,
  isFailed,
}: StartCreateProps) => (
  <div className="flex flex-col items-stretch gap-2 md:items-start">
    <Button
      type="primary"
      variant="primary"
      htmlType="submit"
      disabled={isDisabled}
      isLoading={isCreating}
      className={TALL_BUTTON_CLASS_NAME}
    >
      <Trans>Utwórz szkic</Trans>
    </Button>
    {isFailed && (
      <p role="alert" className="text-sm leading-5 text-gi-red">
        <Trans>
          Nie udało się zapisać szkicu w tej przeglądarce. Spróbuj jeszcze raz.
        </Trans>
      </p>
    )}
  </div>
);

import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import { TALL_BUTTON_CLASS_NAME } from "@/constants/button";
import { useConsent } from "@/utils/consent/useConsent";

import type { ConsentChoiceButtonsProps } from "./ConsentChoiceButtons.types";

// Accepting and refusing side by side, in the same style and size, so that
// refusing is as easy as accepting. On a narrow screen they wrap, each as
// wide as the row.
export const ConsentChoiceButtons = ({
  children,
}: ConsentChoiceButtonsProps) => {
  const { t } = useLingui();
  const { acceptAll, rejectOptional } = useConsent();

  return (
    <div className="flex flex-wrap gap-2 [&>*]:grow sm:[&>*]:grow-0">
      {children}
      <Button
        type="primary"
        variant="primary"
        className={TALL_BUTTON_CLASS_NAME}
        onClick={rejectOptional}
      >
        {t`Odrzucam opcjonalne`}
      </Button>
      <Button
        type="primary"
        variant="primary"
        className={TALL_BUTTON_CLASS_NAME}
        onClick={acceptAll}
      >
        {t`Akceptuję wszystkie`}
      </Button>
    </div>
  );
};

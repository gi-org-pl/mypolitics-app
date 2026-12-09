import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import {
  TALL_BUTTON_CLASS_NAME,
  TALL_OUTLINED_BUTTON_CLASS_NAME,
} from "@/constants/button";

import type { AdminAccountActionsProps } from "./AdminAccountActions.types";

// The steps the account allows, as on the review of a quiz: suspending an
// active account (outlined) or reinstating a suspended one (primary), and
// turning two-step sign-in off while it is on. On the admin's own account
// they are there, but held: the API refuses them. On a phone the buttons
// take the full width, one under another.
export const AdminAccountActions = ({
  status,
  mfaEnabled,
  isOwn,
  onOpen,
}: AdminAccountActionsProps) => {
  const { t } = useLingui();

  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
      {status === "ACTIVE" ? (
        <Button
          type="outlined"
          variant="primary"
          disabled={isOwn}
          onClick={() => onOpen("suspend")}
          className={TALL_OUTLINED_BUTTON_CLASS_NAME}
        >
          {t`Zawieś`}
        </Button>
      ) : (
        <Button
          type="primary"
          variant="primary"
          disabled={isOwn}
          onClick={() => onOpen("reinstate")}
          className={TALL_BUTTON_CLASS_NAME}
        >
          {t`Przywróć`}
        </Button>
      )}
      {mfaEnabled && (
        <Button
          type="outlined"
          variant="primary"
          disabled={isOwn}
          onClick={() => onOpen("mfa-reset")}
          className={TALL_OUTLINED_BUTTON_CLASS_NAME}
        >
          {t`Wyłącz logowanie dwuetapowe`}
        </Button>
      )}
    </div>
  );
};

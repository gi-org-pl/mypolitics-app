import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import arrowsIcon from "@/assets/icons/arrows-horizontal.svg";
import { COMPACT_BUTTON_CLASS_NAME } from "@/constants/button";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { AdminQuizOwnerChangeProps } from "./AdminQuizOwnerChange.types";

// The button that gives the quiz to an account, or to another one. On a
// phone the change is its sign alone, which leaves the row to the name and
// the e-mail.
export const AdminQuizOwnerChange = ({
  hasAccount,
  onChange,
}: AdminQuizOwnerChangeProps) => {
  const { t } = useLingui();

  if (!hasAccount)
    return (
      <Button
        type="outlined"
        variant="primary"
        onClick={onChange}
        className={`${COMPACT_BUTTON_CLASS_NAME} shrink-0 bg-white`}
      >
        {t`Przypisz konto`}
      </Button>
    );

  return (
    <Button
      type="outlined"
      variant="primary"
      onClick={onChange}
      title={t`Zmień konto`}
      className={`${COMPACT_BUTTON_CLASS_NAME} shrink-0 bg-white max-md:w-10 max-md:px-0`}
    >
      <span
        aria-hidden="true"
        className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain md:hidden`}
        style={getIconMaskStyle(arrowsIcon)}
      />
      <span className="max-md:sr-only">{t`Zmień konto`}</span>
    </Button>
  );
};

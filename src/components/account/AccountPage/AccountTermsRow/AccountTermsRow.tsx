import { useLingui } from "@lingui/react/macro";
import bookIcon from "@/assets/icons/book.svg";
import linkIcon from "@/assets/icons/link.svg";
import { AccountIconButton } from "@/components/account/AccountIconButton/AccountIconButton";
import { AccountRow } from "@/components/account/AccountRow/AccountRow";
import { PATHS } from "@/constants/paths";
import { toShortDate } from "@/utils/date/toShortDate";

import type { AccountTermsRowProps } from "./AccountTermsRow.types";

// "Regulamin": that the person accepted the terms, and when, with the way to
// read them. A date the API did not give leaves just "accepted".
export const AccountTermsRow = ({ acceptedAt }: AccountTermsRowProps) => {
  const { t, i18n } = useLingui();
  const date = acceptedAt ? toShortDate(acceptedAt, i18n.locale) : undefined;

  return (
    <AccountRow
      icon={bookIcon}
      label={t`Regulamin`}
      value={date ? t`Zaakceptowany ${date}` : t`Zaakceptowany`}
      action={
        <AccountIconButton
          label={t`Otwórz Regulamin`}
          icon={linkIcon}
          iconSize={20}
          to={PATHS.terms}
        />
      }
    />
  );
};

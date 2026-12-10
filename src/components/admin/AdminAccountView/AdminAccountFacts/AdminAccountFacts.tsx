import { Trans, useLingui } from "@lingui/react/macro";

import { toAccountRoleNames } from "@/utils/admin/accounts/toAccountRoleNames";
import { toSignInMethodName } from "@/utils/admin/accounts/toSignInMethodName";
import { toDateTime } from "@/utils/date/toDateTime";
import { toLongDate } from "@/utils/date/toLongDate";

import {
  FACT_NAME_CLASS_NAME,
  FACT_ROW_CLASS_NAME,
  FACT_VALUE_CLASS_NAME,
} from "./AdminAccountFacts.constants";
import type { AdminAccountFactsProps } from "./AdminAccountFacts.types";

// What the API tells of an account, one row each, in a card: the day it
// was made, the last sign-in, whether its e-mail is confirmed, whether
// two-step sign-in is on and its roles. The roles come from the Google groups, so they are read,
// never changed here.
export const AdminAccountFacts = ({
  account: { createdAt, lastSignIn, emailVerified, mfaEnabled, roles },
}: AdminAccountFactsProps) => {
  const { t, i18n } = useLingui();

  return (
    <dl className="flex flex-col rounded-3xl border border-gi-dark-ash bg-background px-4 text-gi-primary">
      <div className={FACT_ROW_CLASS_NAME}>
        <dt className={FACT_NAME_CLASS_NAME}>
          <Trans>Założone</Trans>
        </dt>
        <dd className={FACT_VALUE_CLASS_NAME}>
          {toLongDate(createdAt, i18n.locale)}
        </dd>
      </div>
      <div className={FACT_ROW_CLASS_NAME}>
        <dt className={FACT_NAME_CLASS_NAME}>
          <Trans>Ostatnie logowanie</Trans>
        </dt>
        <dd className={FACT_VALUE_CLASS_NAME}>
          {lastSignIn ? (
            <>
              <time dateTime={lastSignIn.signedInAt}>
                {toDateTime(lastSignIn.signedInAt, i18n.locale)}
              </time>
              {", "}
              {toSignInMethodName(
                lastSignIn.method,
                (label) => i18n._(label),
                t`inny sposób`,
              )}
            </>
          ) : (
            t`brak danych`
          )}
        </dd>
      </div>
      <div className={FACT_ROW_CLASS_NAME}>
        <dt className={FACT_NAME_CLASS_NAME}>
          <Trans>E-mail</Trans>
        </dt>
        <dd className={FACT_VALUE_CLASS_NAME}>
          {emailVerified ? t`Potwierdzony` : t`Niepotwierdzony`}
        </dd>
      </div>
      <div className={FACT_ROW_CLASS_NAME}>
        <dt className={FACT_NAME_CLASS_NAME}>
          <Trans>Logowanie dwuetapowe</Trans>
        </dt>
        <dd className={FACT_VALUE_CLASS_NAME}>
          {mfaEnabled ? t`Włączone` : t`Wyłączone`}
        </dd>
      </div>
      <div className={FACT_ROW_CLASS_NAME}>
        <dt className={FACT_NAME_CLASS_NAME}>
          <Trans>Role</Trans>
        </dt>
        <dd className={FACT_VALUE_CLASS_NAME}>
          {toAccountRoleNames(roles, (label) => i18n._(label)) || t`brak`}
        </dd>
      </div>
    </dl>
  );
};

import { Trans, useLingui } from "@lingui/react/macro";

import { toSignInMethodName } from "@/utils/admin/accounts/toSignInMethodName";
import { toDateTime } from "@/utils/date/toDateTime";

import {
  FACT_NAME_CLASS_NAME,
  FACT_VALUE_CLASS_NAME,
} from "../AdminAccountFacts/AdminAccountFacts.constants";
import { AdminActivityList } from "../AdminActivityList/AdminActivityList";
import type { AdminAccountSessionsProps } from "./AdminAccountSessions.types";

// The sessions of an account that have not expired, newest first: the way
// it signed in, when the session started - a session older than the
// record of its start has none - and when it ends.
export const AdminAccountSessions = ({
  state,
  onPageChange,
  onRetry,
}: AdminAccountSessionsProps) => {
  const { t, i18n } = useLingui();

  return (
    <AdminActivityList
      state={state}
      loadingLabel={t`Wczytujemy sesje`}
      emptyText={t`Brak aktywnych sesji`}
      pagesLabel={t`Strony sesji`}
      getKey={({ id }) => id}
      renderItem={({ method, startedAt, expiresAt }) => {
        const started = startedAt && (
          <time dateTime={startedAt}>{toDateTime(startedAt, i18n.locale)}</time>
        );
        const ends = (
          <time dateTime={expiresAt}>{toDateTime(expiresAt, i18n.locale)}</time>
        );

        return (
          <>
            <span className={FACT_VALUE_CLASS_NAME}>
              {toSignInMethodName(
                method,
                (label) => i18n._(label),
                t`Inny sposób`,
              )}
            </span>
            <span
              className={`${FACT_NAME_CLASS_NAME} flex flex-col sm:text-right`}
            >
              <span>
                {started ? (
                  <Trans>Od {started}</Trans>
                ) : (
                  <Trans>Początek nieznany</Trans>
                )}
              </span>
              <span>
                <Trans>Wygasa {ends}</Trans>
              </span>
            </span>
          </>
        );
      }}
      onPageChange={onPageChange}
      onRetry={onRetry}
    />
  );
};

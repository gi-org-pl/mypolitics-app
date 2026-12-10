import { useLingui } from "@lingui/react/macro";

import { toSignInMethodName } from "@/utils/admin/accounts/toSignInMethodName";
import { toDateTime } from "@/utils/date/toDateTime";

import {
  FACT_NAME_CLASS_NAME,
  FACT_VALUE_CLASS_NAME,
} from "../AdminAccountFacts/AdminAccountFacts.constants";
import { AdminActivityList } from "../AdminActivityList/AdminActivityList";
import type { AdminAccountSignInsProps } from "./AdminAccountSignIns.types";

// The recent sign-ins of an account, newest first: the way it signed in
// and the moment. The API records nothing else - no address, no device.
export const AdminAccountSignIns = ({
  state,
  onPageChange,
  onRetry,
}: AdminAccountSignInsProps) => {
  const { t, i18n } = useLingui();

  return (
    <AdminActivityList
      state={state}
      loadingLabel={t`Wczytujemy logowania`}
      emptyText={t`Brak zapisanych logowań`}
      pagesLabel={t`Strony logowań`}
      getKey={({ method, signedInAt }) => `${method}|${signedInAt}`}
      renderItem={({ method, signedInAt }) => (
        <>
          <span className={FACT_VALUE_CLASS_NAME}>
            {toSignInMethodName(
              method,
              (label) => i18n._(label),
              t`Inny sposób`,
            )}
          </span>
          <time dateTime={signedInAt} className={FACT_NAME_CLASS_NAME}>
            {toDateTime(signedInAt, i18n.locale)}
          </time>
        </>
      )}
      onPageChange={onPageChange}
      onRetry={onRetry}
    />
  );
};

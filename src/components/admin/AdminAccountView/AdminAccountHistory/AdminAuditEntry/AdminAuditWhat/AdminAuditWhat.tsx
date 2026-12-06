import { Trans, useLingui } from "@lingui/react/macro";

import { AdminAuditQuizChange } from "./AdminAuditQuizChange/AdminAuditQuizChange";
import { AdminAuditRoleChange } from "./AdminAuditRoleChange/AdminAuditRoleChange";
import { ACCOUNT_STEP_TEXTS } from "./AdminAuditWhat.constants";
import type { AdminAuditWhatProps } from "./AdminAuditWhat.types";

// What an entry of the history records: a step on an account, a step on a
// quiz, roles from Google - or, for an action the app does not know yet, a
// change of some other kind.
export const AdminAuditWhat = ({
  entry: { action, surveyId, roles },
  titles,
}: AdminAuditWhatProps) => {
  const { i18n } = useLingui();
  const accountStep = action && ACCOUNT_STEP_TEXTS[action];

  if (accountStep) return i18n._(accountStep);

  if (action === "ROLES_CHANGED") return <AdminAuditRoleChange roles={roles} />;

  if (
    action === "OWNER_ASSIGNED" ||
    action === "SURVEY_APPROVED" ||
    action === "SURVEY_RETURNED_TO_DRAFT"
  )
    return (
      <AdminAuditQuizChange
        action={action}
        surveyId={surveyId}
        title={surveyId ? titles[surveyId] : undefined}
      />
    );

  return <Trans>Inna zmiana</Trans>;
};

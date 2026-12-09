import { Trans } from "@lingui/react/macro";
import { Link } from "react-router";

import { TEXT_LINK_CLASS_NAME } from "@/constants/link";
import { PATHS } from "@/constants/paths";

import type { AdminAuditQuizChangeProps } from "./AdminAuditQuizChange.types";

// A step on a quiz in the history: approved, sent back or assigned, with
// the title of the quiz leading to its review. A quiz that could not be
// named is mentioned without a title.
export const AdminAuditQuizChange = ({
  action,
  surveyId,
  title,
}: AdminAuditQuizChangeProps) => {
  const quiz = surveyId && title !== undefined && (
    <Link to={PATHS.adminQuiz(surveyId)} className={TEXT_LINK_CLASS_NAME}>
      {title}
    </Link>
  );

  if (action === "SURVEY_APPROVED")
    return quiz ? (
      <Trans>Zatwierdzono quiz „{quiz}”</Trans>
    ) : (
      <Trans>Zatwierdzono quiz</Trans>
    );

  if (action === "SURVEY_RETURNED_TO_DRAFT")
    return quiz ? (
      <Trans>Odesłano do poprawy quiz „{quiz}”</Trans>
    ) : (
      <Trans>Odesłano do poprawy quiz</Trans>
    );

  return quiz ? (
    <Trans>Przypisano quiz „{quiz}”</Trans>
  ) : (
    <Trans>Przypisano quiz</Trans>
  );
};

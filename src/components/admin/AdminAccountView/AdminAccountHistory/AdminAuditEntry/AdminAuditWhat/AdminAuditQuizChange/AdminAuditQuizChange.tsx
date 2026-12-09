import { Trans } from "@lingui/react/macro";
import { Link } from "react-router";

import { TEXT_LINK_CLASS_NAME } from "@/constants/link";
import { PATHS } from "@/constants/paths";

import type { AdminAuditQuizChangeProps } from "./AdminAuditQuizChange.types";

// A step on a quiz in the history: published, sent back, rejected, removed,
// replaced by its newer version or assigned, with the title of the quiz
// leading to its review. A quiz that could not be named is mentioned
// without a title.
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

  switch (action) {
    case "SURVEY_PUBLISHED":
      return quiz ? (
        <Trans>Opublikowano quiz „{quiz}”</Trans>
      ) : (
        <Trans>Opublikowano quiz</Trans>
      );
    case "SURVEY_SENT_BACK_FOR_FIXES":
      return quiz ? (
        <Trans>Odesłano do poprawy quiz „{quiz}”</Trans>
      ) : (
        <Trans>Odesłano do poprawy quiz</Trans>
      );
    case "SURVEY_REJECTED":
      return quiz ? (
        <Trans>Odrzucono quiz „{quiz}”</Trans>
      ) : (
        <Trans>Odrzucono quiz</Trans>
      );
    case "SURVEY_REMOVED":
      return quiz ? (
        <Trans>Usunięto z publikacji quiz „{quiz}”</Trans>
      ) : (
        <Trans>Usunięto z publikacji quiz</Trans>
      );
    case "SURVEY_REPLACED_BY_NEWER_VERSION":
      return quiz ? (
        <Trans>Nowsza wersja zastąpiła quiz „{quiz}”</Trans>
      ) : (
        <Trans>Nowsza wersja zastąpiła quiz</Trans>
      );
    default:
      return quiz ? (
        <Trans>Przypisano quiz „{quiz}”</Trans>
      ) : (
        <Trans>Przypisano quiz</Trans>
      );
  }
};

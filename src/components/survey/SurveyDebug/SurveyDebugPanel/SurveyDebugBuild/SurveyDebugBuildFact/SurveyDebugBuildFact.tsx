import { useLingui } from "@lingui/react/macro";

import { FLAG_LABELS } from "./SurveyDebugBuildFact.constants";
import type { SurveyDebugBuildFactProps } from "./SurveyDebugBuildFact.types";

// One term of the build's list: a flag as yes or no, any other value as it is.
export const SurveyDebugBuildFact = ({
  label,
  value,
}: SurveyDebugBuildFactProps) => {
  const { i18n } = useLingui();

  return (
    <>
      <dt className="text-gi-gray">{label}</dt>
      <dd className="min-w-0 wrap-break-word">
        {typeof value === "string"
          ? value
          : i18n._(FLAG_LABELS[value ? "on" : "off"])}
      </dd>
    </>
  );
};

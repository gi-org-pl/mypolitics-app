import { useLingui } from "@lingui/react";

import { LegalSummaryIcon } from "@/components/legal/LegalSummary/LegalSummaryItem/LegalSummaryIcon/LegalSummaryIcon";

import type { EduGuideTeaserScenarioProps } from "./EduGuideTeaserScenario.types";

// One scenario of the guide's card: a document icon, its title and, under
// it, its curriculum topic.
export const EduGuideTeaserScenario = ({
  scenario,
}: EduGuideTeaserScenarioProps) => {
  const { i18n } = useLingui();

  return (
    <li className="flex items-center gap-3 text-gi-primary">
      <LegalSummaryIcon name="rules" />
      <span className="flex min-w-0 flex-col">
        <span className="text-base leading-tight font-bold">
          {i18n._(scenario.title)}
        </span>
        <span className="text-sm leading-normal text-gi-dark-gray">
          {i18n._(scenario.topic)}
        </span>
      </span>
    </li>
  );
};

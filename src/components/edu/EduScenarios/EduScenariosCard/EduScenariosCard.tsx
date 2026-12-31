import { useLingui } from "@lingui/react";
import { Trans } from "@lingui/react/macro";

import { QuizCard } from "@/components/shared/QuizCard/QuizCard";

import type { EduScenariosCardProps } from "./EduScenariosCard.types";
import { EduScenariosFileLink } from "./EduScenariosFileLink/EduScenariosFileLink";

// One scenario: its title, its topic, audience and length, the card of the
// quiz it is built on (once published) and the links to its lesson plan and
// worksheet (once uploaded).
export const EduScenariosCard = ({ card }: EduScenariosCardProps) => {
  const { i18n } = useLingui();
  const { scenario, quiz, scenarioUrl, worksheetUrl } = card;
  const minutes = scenario.minutes;

  return (
    <li className="flex min-w-0 flex-col gap-4 rounded-3xl bg-white p-4 text-gi-primary md:p-6">
      <div className="flex flex-col gap-1">
        <h3 className="text-lg leading-6 font-bold">
          {i18n._(scenario.title)}
        </h3>
        <p className="text-sm leading-5 text-gi-dark-gray">
          {i18n._(scenario.topic)} · {i18n._(scenario.audience)} ·{" "}
          <Trans>{minutes} min</Trans>
        </p>
      </div>
      {quiz && <QuizCard quiz={quiz} layout="row" headingLevel={3} />}
      {(scenarioUrl || worksheetUrl) && (
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {scenarioUrl && (
            <EduScenariosFileLink
              fileId={scenario.scenarioFileId}
              url={scenarioUrl}
              label={<Trans>Scenariusz</Trans>}
            />
          )}
          {worksheetUrl && (
            <EduScenariosFileLink
              fileId={scenario.worksheetFileId}
              url={worksheetUrl}
              label={<Trans>Karta pracy</Trans>}
            />
          )}
        </div>
      )}
    </li>
  );
};

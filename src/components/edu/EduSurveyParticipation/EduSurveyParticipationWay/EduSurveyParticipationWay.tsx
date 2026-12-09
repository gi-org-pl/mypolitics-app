import { useLingui } from "@lingui/react";

import type { EduSurveyParticipationWayProps } from "./EduSurveyParticipationWay.types";

// One way to take part, as a white card: its name and what it takes.
export const EduSurveyParticipationWay = ({
  way,
}: EduSurveyParticipationWayProps) => {
  const { i18n } = useLingui();

  return (
    <li className="flex flex-col gap-1 rounded-3xl bg-white p-4 md:p-6">
      <span className="text-lg leading-6 font-bold">{i18n._(way.title)}</span>
      <span className="text-base leading-5.5 text-gi-dark-gray">
        {i18n._(way.text)}
      </span>
    </li>
  );
};

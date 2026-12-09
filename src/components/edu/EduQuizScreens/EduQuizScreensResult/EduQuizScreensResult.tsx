import { useLingui } from "@lingui/react";
import { Trans } from "@lingui/react/macro";

import { UniversalAxis } from "@/components/shared/UniversalAxis/UniversalAxis";

import {
  EDU_QUIZ_SCREENS_AXES,
  EDU_QUIZ_SCREENS_END_COLOR,
  EDU_QUIZ_SCREENS_START_COLOR,
} from "../EduQuizScreens.constants";

// The result phone's screen: a heading, the quiz's axes drawn by the app's
// own axis with their labels, and a line that says they are working names
// with example values.
export const EduQuizScreensResult = () => {
  const { i18n } = useLingui();

  return (
    <>
      <p className="font-(family-name:--font-family-poppins) text-lg leading-6 font-bold">
        <Trans>Twoje spojrzenie na historię</Trans>
      </p>
      {EDU_QUIZ_SCREENS_AXES.map((axis) => (
        <UniversalAxis
          key={axis.start.id}
          start={{
            orientation: {
              id: `start-${axis.start.id}`,
              type: "ideology",
              name: i18n._(axis.start),
              color: EDU_QUIZ_SCREENS_START_COLOR,
            },
            value: axis.startValue,
          }}
          end={{
            orientation: {
              id: `end-${axis.end.id}`,
              type: "ideology",
              name: i18n._(axis.end),
              color: EDU_QUIZ_SCREENS_END_COLOR,
            },
            value: axis.endValue,
          }}
          showLabels
          hasDetails={false}
        />
      ))}
      <p className="text-sm leading-5 text-gi-dark-gray">
        <Trans>
          Osie z koncepcji quizu „Historia” - robocze nazwy i przykładowe
          wartości.
        </Trans>
      </p>
    </>
  );
};

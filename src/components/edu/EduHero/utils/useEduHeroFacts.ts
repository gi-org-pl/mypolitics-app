import { plural } from "@lingui/core/macro";
import { useLingui } from "@lingui/react/macro";

import bookIcon from "@/assets/icons/book.svg";
import checkIcon from "@/assets/icons/check.svg";
import quizIcon from "@/assets/icons/quiz.svg";

import type { EduHeroFact } from "../EduHero.types";

// The facts of the band: how many educational quizzes there are (left out
// while there is none), how many lesson scenarios, and that it is free.
export const useEduHeroFacts = (
  quizCount: number,
  scenarioCount: number,
): EduHeroFact[] => {
  const { t } = useLingui();
  const quizzes: EduHeroFact[] =
    quizCount > 0
      ? [
          {
            key: "quizzes",
            icon: quizIcon,
            label: t({
              message: plural(quizCount, {
                one: "# quiz",
                few: "# quizy",
                many: "# quizów",
                other: "# quizu",
              }),
            }),
          },
        ]
      : [];

  return [
    ...quizzes,
    {
      key: "scenarios",
      icon: bookIcon,
      label: t({
        message: plural(scenarioCount, {
          one: "# scenariusz lekcji",
          few: "# scenariusze lekcji",
          many: "# scenariuszy lekcji",
          other: "# scenariusza lekcji",
        }),
      }),
    },
    { key: "free", icon: checkIcon, label: t`Bezpłatnie` },
  ];
};

import { Trans } from "@lingui/react/macro";
import { useId } from "react";

import { QUIZ_LANDING_CONTAINER_CLASS_NAME } from "@/constants/quiz-landing";

import type { EduScenariosProps } from "./EduScenarios.types";
import { EduScenariosCard } from "./EduScenariosCard/EduScenariosCard";

// The lesson scenarios of the guide on a light band, a card each: one
// column on a phone, two from the tablet up.
export const EduScenarios = ({ cards }: EduScenariosProps) => {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="w-full bg-gi-ash py-12 md:py-16"
    >
      <div
        className={`${QUIZ_LANDING_CONTAINER_CLASS_NAME} flex flex-col gap-6 md:gap-8`}
      >
        <h2
          id={headingId}
          className="font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-gi-primary md:text-[40px] md:leading-12"
        >
          <Trans>Scenariusze lekcji</Trans>
        </h2>
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {cards.map((card) => (
            <EduScenariosCard key={card.scenario.id} card={card} />
          ))}
        </ul>
      </div>
    </section>
  );
};

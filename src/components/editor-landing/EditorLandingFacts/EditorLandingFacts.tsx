import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { EDITOR_LANDING_FACTS } from "@/constants/editor-landing";

// What stands behind a quiz made here, from myPolitics' own numbers: three
// tiles in the look of the educational section's cards, side by side from
// the tablet up.
export const EditorLandingFacts = () => {
  const { i18n } = useLingui();
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="flex w-full flex-col gap-4 md:gap-6"
    >
      <h2
        id={headingId}
        className="font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-gi-primary md:text-[40px] md:leading-12"
      >
        <Trans>myPolitics w liczbach</Trans>
      </h2>
      <ul className="grid grid-cols-1 gap-3 text-gi-primary md:grid-cols-3">
        {EDITOR_LANDING_FACTS.map((fact) => (
          <li
            key={fact.id}
            className="flex flex-col gap-1 rounded-lg bg-gi-light-gray p-4 md:p-6"
          >
            <span className="font-(family-name:--font-family-poppins) text-[32px] leading-10 font-bold md:text-[40px] md:leading-12">
              {i18n._(fact.value)}
            </span>
            <span className="text-base leading-5.5">{i18n._(fact.text)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
};

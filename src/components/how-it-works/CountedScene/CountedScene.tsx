import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";

import checkmarkIcon from "@/assets/icons/checkmark.svg";
import xIcon from "@/assets/icons/x.svg";

import { HowItWorksScene } from "../HowItWorksScene/HowItWorksScene";
import { CountedList } from "./CountedList/CountedList";
import { COUNTED, NOT_COUNTED } from "./CountedScene.constants";

// What goes into the calculation, beside what never does.
export const CountedScene = () => {
  const { i18n } = useLingui();
  const headingId = useId();

  return (
    <HowItWorksScene
      headingId={headingId}
      title={<Trans>Liczą się tylko Twoje odpowiedzi</Trans>}
      sentence={
        <Trans>Na wyniki ma wpływ tylko to, co zdecydujesz w pytaniach.</Trans>
      }
    >
      <div className="grid gap-2 md:grid-cols-2 md:gap-4">
        <CountedList
          title={<Trans>Liczy się</Trans>}
          icon={checkmarkIcon}
          items={COUNTED.map((item) => i18n._(item))}
        />
        <CountedList
          title={<Trans>Nie liczy się</Trans>}
          icon={xIcon}
          items={NOT_COUNTED.map((item) => i18n._(item))}
        />
      </div>
    </HowItWorksScene>
  );
};

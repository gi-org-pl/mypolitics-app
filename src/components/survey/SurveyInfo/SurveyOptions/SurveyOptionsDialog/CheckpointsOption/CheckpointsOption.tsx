import { Switch } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";
import { useId } from "react";

import { SurveyCheckpointHalfway } from "@/components/survey/SurveyCheckpointHalfway/SurveyCheckpointHalfway";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { useFocusOnChange } from "@/utils/dom/useFocusOnChange";
import { doNothing } from "@/utils/function/doNothing";

import {
  EXAMPLE_CARD,
  EXAMPLE_CLASS_NAME,
} from "./CheckpointsOption.constants";
import type { CheckpointsOptionProps } from "./CheckpointsOption.types";

// The switch of the checkpoints over what it switches: a real card, out of
// reach of the pointer and of a screen reader, that fades when they are off.
//
// Off while a card is up, the card goes and the questionnaire behind the
// dialog gives the focus to its next question; the switch takes it back.
export const CheckpointsOption = ({
  isOn,
  onChange,
}: CheckpointsOptionProps) => {
  const switchId = useId();
  const switchRef = useFocusOnChange<HTMLButtonElement>(isOn);

  return (
    <div className="flex w-full flex-col rounded-3xl bg-gi-ash p-4 pt-2">
      <div className="flex min-h-11 items-center justify-between gap-4">
        <label
          htmlFor={switchId}
          className="grow cursor-pointer py-2.5 text-base leading-6 font-bold text-gi-dark-gray"
        >
          <Trans>Checkpointy między pytaniami</Trans>
        </label>
        <Switch
          ref={switchRef}
          id={switchId}
          checked={isOn}
          onCheckedChange={onChange}
        />
      </div>
      <div
        inert
        aria-hidden="true"
        data-testid="checkpoint-example"
        className={`${EXAMPLE_CLASS_NAME} ${TINT_CLASS_NAME} ${isOn ? "" : "opacity-35"}`}
      >
        <SurveyCheckpointHalfway
          card={EXAMPLE_CARD}
          onReveal={() => undefined}
          onContinue={doNothing}
          onOptOut={doNothing}
        />
      </div>
    </div>
  );
};

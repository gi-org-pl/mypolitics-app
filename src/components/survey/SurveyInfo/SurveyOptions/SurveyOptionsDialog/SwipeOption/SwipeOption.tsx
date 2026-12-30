import { Switch } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";
import { useId } from "react";

import { SurveySwipeSides } from "@/components/survey/SurveySwipeSides/SurveySwipeSides";
import { SurveySwipeSigns } from "@/components/survey/SurveySwipeSigns/SurveySwipeSigns";
import { TINT_CLASS_NAME } from "@/constants/motion";

import type { SwipeOptionProps } from "./SwipeOption.types";

// The switch of answering by swiping over a picture of it, which fades when it
// is off: a small card between the four sides it can go to.
export const SwipeOption = ({ isOn, onChange }: SwipeOptionProps) => {
  const switchId = useId();

  return (
    <div className="flex w-full flex-col rounded-3xl bg-gi-ash p-4 pt-2">
      <div className="flex min-h-11 items-center justify-between gap-4">
        <label
          htmlFor={switchId}
          className="grow cursor-pointer py-2.5 text-base leading-6 font-bold text-gi-dark-gray"
        >
          <Trans>Odpowiadanie przesunięciem</Trans>
        </label>
        <Switch id={switchId} checked={isOn} onCheckedChange={onChange} />
      </div>
      <div className="pt-2">
        <div
          aria-hidden="true"
          data-testid="swipe-example"
          className={`relative flex w-full justify-center overflow-clip rounded-3xl bg-background p-8 ${TINT_CLASS_NAME} ${isOn ? "" : "opacity-35"}`}
        >
          <SurveySwipeSides className="[--swipe-glow:1]" />
          <span className="relative flex w-28 flex-col gap-1.5 rounded-2xl bg-gi-ash p-4">
            <span className="mb-1 h-6 rounded-lg bg-background" />
            <span className="h-3 rounded-full bg-background" />
            <span className="h-3 rounded-full bg-background" />
            <span className="h-3 rounded-full bg-background" />
            <span className="h-3 rounded-full bg-background" />
            <SurveySwipeSigns className="size-8" />
          </span>
        </div>
      </div>
    </div>
  );
};

import { useLingui } from "@lingui/react/macro";
import type { Ref } from "react";

import type { Orientation } from "@/types/orientation";
import type { ResultModuleLowMatch } from "@/types/results";
import { isNamedMatch } from "@/utils/results/isNamedMatch";

import { MatchBar } from "../MatchBar/MatchBar";
import { MatchPortrait } from "../MatchPortrait/MatchPortrait";

interface ArchetypeToyProps {
  orientation: Orientation;
  name: string; // what the scene calls it
  value: number;
  lowMatch: ResultModuleLowMatch;
  isSettled: boolean; // false = the value is on its way, so it says nothing of the match yet
  portraitRef: Ref<HTMLDivElement>;
}

// The module on the stage of its scene: the character, or the question mark
// in its place, its name as the card writes it, and the percent on a bar
// with the places where the module changes its mind.
export const ArchetypeToy = ({
  orientation,
  name,
  value,
  lowMatch,
  isSettled,
  portraitRef,
}: ArchetypeToyProps) => {
  const { t } = useLingui();
  const isNamed = isNamedMatch(value, lowMatch);

  return (
    <div className="mx-auto flex w-full max-w-md min-w-0 flex-col items-center gap-3 md:gap-5">
      <MatchPortrait
        ref={portraitRef}
        orientation={orientation}
        value={value}
        isNamed={isNamed}
      />
      <p
        data-testid="archetype-toy-name"
        className={`max-w-full min-h-5 text-center text-base leading-5 font-bold wrap-break-word ${isNamed ? "text-gi-primary" : "text-gi-primary/70"}`}
      >
        {isNamed ? name : isSettled && t`Brak dopasowania`}
      </p>
      <MatchBar
        orientation={orientation}
        name={name}
        value={value}
        isNamed={isNamed}
        hasWeakMatch={lowMatch !== "no_match"}
      />
    </div>
  );
};

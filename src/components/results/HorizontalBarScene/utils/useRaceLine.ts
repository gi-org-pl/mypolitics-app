import { useLingui } from "@lingui/react/macro";

import { useNameList } from "@/utils/module-scene/useNameList";

import { getAward } from "./getAward";
import { getLeaderPlace } from "./getLeaderPlace";
import { raceValues } from "./raceValues";

interface RaceState {
  own: readonly number[]; // the percents of the racers before any answer
  names: readonly string[];
  answers: readonly number[];
  category?: string;
}

// What the scene says: the rule before the first answer, then who takes the
// lead with the last one, or who got its points.
export const useRaceLine = ({
  own,
  names,
  answers,
  category,
}: RaceState): string => {
  const { t } = useLingui();
  const toList = useNameList();
  const last = answers.at(-1);

  if (last === undefined) {
    return category
      ? t`Tu liczą się tylko pytania z kategorii „${category}”.`
      : t`Jedna odpowiedź może dać punkty kilku wynikom.`;
  }

  const earlier = answers.slice(0, -1);
  const leader = getLeaderPlace(raceValues(own, answers));

  if (leader !== getLeaderPlace(raceValues(own, earlier))) {
    const name = names[leader];

    return t`„${name}” wychodzi na prowadzenie.`;
  }

  const { places } = getAward(own.length, earlier.length, last);
  const list = toList(places.map((place) => names[place]));

  return places.length > 0
    ? t`Punkty dla: ${list}.`
    : t`Tym razem nikt nie dostaje punktów.`;
};

import { useRef } from "react";

import type { PressAnswer } from "@/components/results/AnswerScale/AnswerScale.types";
import { AnswerStage } from "@/components/results/AnswerStage/AnswerStage";
import type { ResolvedModuleOf } from "@/components/results/ModuleDrawing/ModuleDrawing.types";
import type { Race } from "@/types/module-scene";
import { getOwnValue } from "@/utils/module-scene/getOwnValue";
import { getRace } from "@/utils/module-scene/getRace";
import { useSampleAnswers } from "@/utils/module-scene/samples/useSampleAnswers";
import { useArrival } from "@/utils/module-scene/useArrival";
import { useSceneName } from "@/utils/module-scene/useSceneName";
import { toSingleLine } from "@/utils/text/toSingleLine";

import { RaceToy } from "./RaceToy/RaceToy";
import { getAward } from "./utils/getAward";
import { raceValues } from "./utils/raceValues";
import { rankRacers } from "./utils/rankRacers";
import { useRaceLine } from "./utils/useRaceLine";
import { useRaceStatements } from "./utils/useRaceStatements";

const NOBODY: Race = { racers: [] };

interface HorizontalBarSceneProps {
  module: ResolvedModuleOf<"horizontal_bar">;
}

// The ranking as a race of its first results: one answer gives points to
// every one that agrees with it, so several bars move at once, and a row
// that overtakes another changes places with it.
export const HorizontalBarScene = ({ module }: HorizontalBarSceneProps) => {
  const { answers, toss, addAnswer } = useSampleAnswers();
  const listRef = useRef<HTMLOListElement>(null);
  const hasArrived = useArrival();
  const nameless = useSceneName({});
  const { racers: entries, category } = getRace(module) ?? NOBODY;
  const own = entries.map(getOwnValue);
  const names = entries.map(
    ({ orientation }) => toSingleLine(orientation.name) || nameless,
  );
  const racers = entries.map((entry, place) => ({
    ...entry,
    orientation: { ...entry.orientation, name: names[place] },
  }));
  const statements = useRaceStatements(names);
  const line = useRaceLine({ own, names, answers, category });
  const ranking = rankRacers(
    racers,
    hasArrived ? raceValues(own, answers) : own.map(() => 0),
  );

  const handleAnswer: PressAnswer = (answer, from) => {
    const { places, points } = getAward(racers.length, answers.length, answer);
    const next = rankRacers(racers, raceValues(own, [...answers, answer]));

    // The points fly to the row that stands where theirs is about to be, so
    // that they meet it there.
    const targets = places.map((place) => {
      const { id, color } = racers[place].orientation;
      const row = next.findIndex(({ orientation }) => orientation.id === id);

      return { to: listRef.current?.children[row] ?? null, color };
    });

    addAnswer(answer, from, targets, points);
  };

  return (
    <AnswerStage
      toy={<RaceToy ranking={ranking} category={category} listRef={listRef} />}
      statements={statements}
      answered={answers.length}
      line={line}
      toss={toss}
      onAnswer={handleAnswer}
    />
  );
};

import { useLingui } from "@lingui/react/macro";
import { useContext, useRef, useState } from "react";

import { AnswersStage } from "@/components/results/AnswersStage/AnswersStage";
import type { ResolvedModuleOf } from "@/components/results/ModuleDrawing/ModuleDrawing.types";
import { ThingPicker } from "@/components/results/ThingPicker/ThingPicker";
import { useSourceToss } from "@/utils/module-scene/answers/useSourceToss";
import { ResultSourceContext } from "@/utils/module-scene/resultSourceContext";

import { TraitToy } from "./TraitToy/TraitToy";
import { getTraitViews } from "./utils/getTraitViews";
import { useTraitGroups } from "./utils/useTraitGroups";
import { useTraitThings } from "./utils/useTraitThings";
import { useTraitWords } from "./utils/useTraitWords";

interface TraitsSceneProps {
  module: ResolvedModuleOf<"traits">;
}

// The traits of a result, each explained by the rule of the module: a ring
// with a part for every question of the trait, closed only with all the
// points of every one of them. The answers themselves are listed to the
// person who gave them and to nobody else.
export const TraitsScene = ({ module }: TraitsSceneProps) => {
  const { t } = useLingui();
  const source = useContext(ResultSourceContext);
  const partsRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLElement>(null);
  const views = getTraitViews(module, source, t`Cecha`);
  const [picked, setPicked] = useState(views[0].orientation.id);
  const view =
    views.find(({ orientation }) => orientation.id === picked) ?? views[0];
  const { orientation, parts, shares } = view;
  const { verdict, rule, ringLabel } = useTraitWords(view, source);
  const groups = useTraitGroups(parts);
  const things = useTraitThings(views);
  const { hasLanded, ...play } = useSourceToss({
    picked,
    answers: parts,
    listRef,
    getTarget: (place) => partsRef.current?.children[place] ?? null,
    color: orientation.color,
  });

  return (
    <AnswersStage
      picker={
        <ThingPicker
          label={t`Cechy`}
          things={things}
          picked={picked}
          onPick={setPicked}
        />
      }
      toy={
        <TraitToy
          orientation={orientation}
          shares={shares.map((share, place) => (hasLanded(place) ? share : 0))}
          label={ringLabel}
          partsRef={partsRef}
        />
      }
      picked={picked}
      verdict={verdict}
      rule={rule}
      groups={source?.isOwn ? groups : []}
      listRef={listRef}
      play={play}
    />
  );
};

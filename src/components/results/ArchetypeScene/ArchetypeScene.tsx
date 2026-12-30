import { useLingui } from "@lingui/react/macro";
import { useContext, useRef, useState } from "react";

import { AnswersStage } from "@/components/results/AnswersStage/AnswersStage";
import type { ResolvedModuleOf } from "@/components/results/ModuleDrawing/ModuleDrawing.types";
import { ThingPicker } from "@/components/results/ThingPicker/ThingPicker";
import { getSourceAnswers } from "@/utils/module-scene/answers/getSourceAnswers";
import { useOnceTrue } from "@/utils/module-scene/answers/useOnceTrue";
import { useSourceToss } from "@/utils/module-scene/answers/useSourceToss";
import { useWorthGroups } from "@/utils/module-scene/answers/useWorthGroups";
import { getResultThings } from "@/utils/module-scene/ranking/getResultThings";
import { useRankedResults } from "@/utils/module-scene/ranking/useRankedResults";
import { ResultSourceContext } from "@/utils/module-scene/resultSourceContext";
import { isNamedMatch } from "@/utils/results/isNamedMatch";

import { ArchetypeToy } from "./ArchetypeToy/ArchetypeToy";
import { useMatchWords } from "./utils/useMatchWords";

interface ArchetypeSceneProps {
  module: ResolvedModuleOf<"archetype">;
}

// The character a result is the closest to, and every other one it was put
// against, each with the answers behind its percent. The ring closes as the
// points come. Only the closest one can stay without a name, as on the card:
// the others are looked at because they were picked.
export const ArchetypeScene = ({
  module: { entries, lowMatch },
}: ArchetypeSceneProps) => {
  const { t } = useLingui();
  const source = useContext(ResultSourceContext);
  const portraitRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLElement>(null);
  const results = useRankedResults(entries);
  const [picked, setPicked] = useState(results[0].orientation.id);
  const result =
    results.find(({ orientation }) => orientation.id === picked) ?? results[0];
  const { orientation, name, value } = result;
  const shownLowMatch = result === results[0] ? lowMatch : "named";
  const answers = getSourceAnswers(source, picked);
  const groups = useWorthGroups(answers);
  const words = useMatchWords(
    result,
    isNamedMatch(value, shownLowMatch),
    source,
  );
  const { tosses, progress, isSettled } = useSourceToss({
    picked,
    answers,
    listRef,
    getTarget: () => portraitRef.current,
    color: orientation.color,
  });
  const hasArrived = useOnceTrue(isSettled);

  return (
    <AnswersStage
      picker={
        results.length > 1 && (
          <ThingPicker
            label={t`Możliwe dopasowania`}
            things={getResultThings(results)}
            picked={picked}
            onPick={setPicked}
          />
        )
      }
      toy={
        <ArchetypeToy
          orientation={orientation}
          name={name}
          value={hasArrived ? value : value * progress}
          lowMatch={shownLowMatch}
          isSettled={hasArrived}
          portraitRef={portraitRef}
        />
      }
      picked={picked}
      {...words}
      groups={source?.isOwn ? groups : []}
      listRef={listRef}
      play={{ tosses, isSettled: hasArrived }}
    />
  );
};

import { useContext, useRef } from "react";

import { AnswersStage } from "@/components/results/AnswersStage/AnswersStage";
import type { ResolvedModuleOf } from "@/components/results/ModuleDrawing/ModuleDrawing.types";
import { getSourceAnswers } from "@/utils/module-scene/answers/getSourceAnswers";
import { useSourceToss } from "@/utils/module-scene/answers/useSourceToss";
import { useWorthGroups } from "@/utils/module-scene/answers/useWorthGroups";
import { getOwnValue } from "@/utils/module-scene/getOwnValue";
import { ResultSourceContext } from "@/utils/module-scene/resultSourceContext";

import { SingleAxisToy } from "./SingleAxisToy/SingleAxisToy";
import { useBarWords } from "./utils/useBarWords";

interface SingleAxisSceneProps {
  module: ResolvedModuleOf<"single_axis">;
}

// The bar of one orientation, filled by the points of the answers behind it.
// The one the bar is about rides on its end to the result, and passes the
// reference line of the author on the way.
export const SingleAxisScene = ({
  module: { entry, marker },
}: SingleAxisSceneProps) => {
  const source = useContext(ResultSourceContext);
  const riderRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLElement>(null);
  const { orientation } = entry;
  const answers = getSourceAnswers(source, orientation.id);
  const groups = useWorthGroups(answers);
  const { progress, ...play } = useSourceToss({
    picked: orientation.id,
    answers,
    listRef,
    getTarget: () => riderRef.current,
    color: orientation.color,
  });

  return (
    <AnswersStage
      toy={
        <SingleAxisToy
          entry={{ orientation, value: getOwnValue(entry) * progress }}
          marker={marker}
          riderRef={riderRef}
        />
      }
      picked={orientation.id}
      {...useBarWords(entry, marker, source)}
      groups={source?.isOwn ? groups : []}
      listRef={listRef}
      play={play}
    />
  );
};

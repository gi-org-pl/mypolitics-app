import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { SurveyCategorySelect } from "@/components/survey/SurveyCategorySelect/SurveyCategorySelect";
import { getTopicWeights } from "@/utils/how-it-works/getTopicWeights";
import { useStagedChoice } from "@/utils/how-it-works/useStagedChoice";

import { HowItWorksScene } from "../HowItWorksScene/HowItWorksScene";
import { SceneStage } from "../SceneStage/SceneStage";
import { WeightCard } from "./WeightCard/WeightCard";
import type { WeightSceneProps } from "./WeightScene.types";

// What the weight of a topic is: one answer in each topic, and the points it
// gives once the topic is picked in the step of a real quiz.
export const WeightScene = ({ quiz }: WeightSceneProps) => {
  const { i18n } = useLingui();
  const headingId = useId();
  const { ref, value, pick } = useStagedChoice<readonly string[]>(
    [],
    [quiz.categories[0].id],
  );
  const topics = getTopicWeights(quiz, value);
  const weight = i18n.number(topics[0].weight, { maximumFractionDigits: 2 });

  return (
    <HowItWorksScene
      headingId={headingId}
      title={<Trans>Tematy mają swoją wagę</Trans>}
      sentence={
        <Trans>
          W quizie możesz wybrać tematy, które są dla Ciebie ważne. Punkty z
          nich mnożymy, w tym przykładzie przez {weight}.
        </Trans>
      }
      control={
        <SurveyCategorySelect
          categories={topics}
          selectedIds={[...value]}
          onChange={pick}
          maxSelection={topics.length}
          prompt={<Trans>Które tematy są dla Ciebie ważne?</Trans>}
        />
      }
    >
      <SceneStage ref={ref}>
        <ul className="grid gap-3 md:grid-cols-2">
          {topics.map((topic) => (
            <WeightCard key={topic.id} topic={topic} />
          ))}
        </ul>
      </SceneStage>
    </HowItWorksScene>
  );
};

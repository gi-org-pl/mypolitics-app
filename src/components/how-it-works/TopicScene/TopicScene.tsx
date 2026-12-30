import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { SegmentedChoice } from "@/components/shared/SegmentedChoice/SegmentedChoice";
import { getCharacterRanking } from "@/utils/how-it-works/getCharacterRanking";
import { getHolidayResult } from "@/utils/how-it-works/getHolidayResult";
import { getTopicShares } from "@/utils/how-it-works/getTopicShares";
import { useStagedChoice } from "@/utils/how-it-works/useStagedChoice";

import { HowItWorksScene } from "../HowItWorksScene/HowItWorksScene";
import { SceneStage } from "../SceneStage/SceneStage";
import { TopicBar } from "./TopicBar/TopicBar";
import { TopicLegend } from "./TopicLegend/TopicLegend";
import { NO_TOPIC_ID } from "./TopicScene.constants";
import type { TopicSceneProps } from "./TopicScene.types";

// What an important topic does: the questions of the picked one take more
// room in every result.
export const TopicScene = ({ quiz, answers, isOwn }: TopicSceneProps) => {
  const { t } = useLingui();
  const headingId = useId();
  const { ref, value, pick } = useStagedChoice<string>(
    NO_TOPIC_ID,
    quiz.categories[0].id,
  );
  const pickedId = value === NO_TOPIC_ID ? undefined : value;
  const picked = pickedId ? [pickedId] : [];
  const weighted = getHolidayResult(quiz, answers, picked);
  const rows = getCharacterRanking(getHolidayResult(quiz, answers)).map(
    ({ orientation, value: before }) => ({
      orientation,
      before,
      after: weighted[orientation.id].value,
      topics: getTopicShares(quiz, answers, picked, orientation.id),
    }),
  );

  return (
    <HowItWorksScene
      headingId={headingId}
      title={<Trans>Ważny temat waży więcej</Trans>}
      sentence={
        <Trans>Odpowiedzi z wybranego tematu mocniej wpływają na wynik.</Trans>
      }
      control={
        <div className="w-full lg:max-w-sm">
          <SegmentedChoice
            labelledBy={headingId}
            options={[
              { id: NO_TOPIC_ID, label: t`Żaden` },
              ...quiz.categories.map(({ id, name = "" }) => ({
                id,
                label: name,
              })),
            ]}
            value={value}
            onChange={pick}
          />
        </div>
      }
    >
      <SceneStage ref={ref} isOwn={isOwn}>
        <div className="flex flex-col gap-3">
          <TopicLegend topics={rows[0].topics} pickedId={pickedId} />
          <ul className="flex flex-col gap-5">
            {rows.map((row) => (
              <TopicBar key={row.orientation.id} {...row} pickedId={pickedId} />
            ))}
          </ul>
        </div>
      </SceneStage>
    </HowItWorksScene>
  );
};

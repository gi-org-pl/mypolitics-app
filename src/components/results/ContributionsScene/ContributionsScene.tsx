import { NolanSceneTitle } from "@/components/results/NolanSceneTitle/NolanSceneTitle";
import { SceneStage } from "@/components/results/SceneStage/SceneStage";
import { useContributionsDescription } from "@/utils/compass/contributions/useContributionsDescription";
import { getPaceStyle } from "@/utils/module-scene/getPaceStyle";
import { hasPlaceNames } from "@/utils/results/compass-title/hasPlaceNames";
import { useNolanTitle } from "@/utils/results/compass-title/useNolanTitle";

import { CategoryStops } from "./CategoryStops/CategoryStops";
import { ContributionsMap } from "./ContributionsMap/ContributionsMap";
import type { ContributionsSceneProps } from "./ContributionsScene.types";
import { TopAnswers } from "./TopAnswers/TopAnswers";
import { getPointPosition } from "./utils/getPointPosition";
import { leaveOut } from "./utils/leaveOut";
import { useLeftOut } from "./utils/useLeftOut";
import { useSceneLine } from "./utils/useSceneLine";
import { useWalk } from "./utils/useWalk";

// How the answers built the position on the compass, to take apart: the way
// from the centre to the result is walked once, category by category, and
// any category can be left out of it. The arrows after it close up, the
// point goes to where the result would be without it, and a ring stays at
// the result. Under it the answers that moved the taker most.
export const ContributionsScene = ({
  contributions,
  horizontalName,
  verticalName,
  position,
  quadrants,
  centreName,
  region,
}: ContributionsSceneProps) => {
  const { leftOutIds, isMoved, toggle } = useLeftOut();
  const way = leaveOut(contributions, leftOutIds);
  const walk = useWalk(contributions.arrows);
  const isWalking = !isMoved && walk.isWalking;
  const title = useNolanTitle(
    isMoved ? getPointPosition(way.position) : position,
    quadrants,
    centreName,
  );
  const description = useContributionsDescription(
    way.arrows.filter(({ categoryId }) => !leftOutIds.includes(categoryId)),
  );
  const line = useSceneLine(contributions.arrows, leftOutIds);

  return (
    <div className="flex flex-col gap-4">
      <SceneStage
        toy={
          <div
            className="mx-auto flex w-full max-w-md min-w-0 flex-col gap-4 px-2 md:px-0"
            style={isMoved ? undefined : getPaceStyle(walk.stepMs)}
          >
            {hasPlaceNames(quadrants, centreName) && (
              <NolanSceneTitle {...title} />
            )}
            <ContributionsMap
              zoomWindow={contributions.window}
              arrows={way.arrows}
              hiddenIds={isWalking ? walk.aheadIds : leftOutIds}
              position={way.position}
              dot={isWalking ? walk.point : undefined}
              ownPlace={isMoved ? contributions.position : undefined}
              quadrants={quadrants}
              description={description}
              region={isMoved || isWalking ? undefined : region}
            />
          </div>
        }
        controls={
          <CategoryStops
            arrows={contributions.arrows}
            leftOutIds={leftOutIds}
            onToggle={toggle}
          />
        }
        line={line}
      />
      <TopAnswers
        contributions={contributions}
        horizontalName={horizontalName}
        verticalName={verticalName}
      />
    </div>
  );
};

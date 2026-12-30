import { useLingui } from "@lingui/react/macro";
import { useCallback, useState } from "react";

import pathIcon from "@/assets/icons/path.svg";
import { ModuleWrapper } from "@/components/shared/ModuleWrapper/ModuleWrapper";
import { MotionSwap } from "@/components/shared/MotionSwap/MotionSwap";
import { getAxisValues } from "@/utils/results/compass/getAxisValues";
import { getQuadrantColor } from "@/utils/results/compass/getQuadrantColor";
import { useMapDescription } from "@/utils/results/compass-title/useMapDescription";
import { useNolanTitle } from "@/utils/results/compass-title/useNolanTitle";
import { getNolanPosition } from "@/utils/results/getNolanPosition";
import { toSingleLine } from "@/utils/text/toSingleLine";
import { NolanMap } from "../NolanMap/NolanMap";
import { QuadrantTitle } from "../QuadrantTitle/QuadrantTitle";
import { ContributionsDialog } from "./ContributionsDialog/ContributionsDialog";
import type { NolanChartProps } from "./NolanChart.types";
import { NolanRows } from "./NolanRows/NolanRows";
import { OpenControl } from "./OpenControl/OpenControl";
import { getOtherPositions } from "./utils/getOtherPositions";
import { useOpenRows } from "./utils/useOpenRows";

export const NolanChart = ({
  horizontal,
  vertical,
  quadrants,
  centreName,
  axisScale,
  comparison,
  comparisons,
  contributions,
  region,
  note,
  onStatsClick,
  onInfoClick,
}: NolanChartProps) => {
  const { t } = useLingui();
  const { isOpen, rowsId, controlRef, toggle } = useOpenRows();
  const [isHowOpen, setIsHowOpen] = useState(false);
  const openHow = useCallback(() => setIsHowOpen(true), []);
  // Athena's Modal re-runs its focus handling whenever onClose changes, so
  // the function it gets has to stay the same between renders.
  const closeHow = useCallback(() => setIsHowOpen(false), []);

  const position = getNolanPosition(
    getAxisValues(horizontal),
    getAxisValues(vertical),
  );
  const otherPosition = getNolanPosition(
    comparison?.horizontal,
    comparison?.vertical,
  );
  const others = getOtherPositions(
    comparisons ?? (comparison ? [comparison] : undefined),
  );
  const horizontalName = toSingleLine(horizontal?.name);
  const verticalName = toSingleLine(vertical?.name);

  const title = useNolanTitle(position, quadrants, centreName);
  const description = useMapDescription({
    title: title.name,
    horizontalName,
    verticalName,
    position,
    others,
    quadrants,
    centreName,
  });

  return (
    <ModuleWrapper
      title={
        title.look === "plain" ? (
          title.name || undefined
        ) : (
          <QuadrantTitle {...title} look={title.look} />
        )
      }
      ariaLabel={title.name}
      actions={
        contributions
          ? [
              {
                name: title.name
                  ? t`Droga do wyniku: ${title.name}`
                  : t`Droga do wyniku`,
                icon: pathIcon,
                onClick: openHow,
              },
            ]
          : undefined
      }
      onStatsClick={onStatsClick}
      onInfoClick={onInfoClick}
    >
      <div className="-mx-4 -mb-4">
        <div className="px-4 pb-4">
          <NolanMap
            description={description}
            horizontalName={horizontalName}
            verticalName={verticalName}
            quadrants={quadrants}
            position={position}
            region={region}
            otherOrientation={comparison?.orientation}
            otherPosition={otherPosition}
            others={others}
          />
        </div>
        <MotionSwap viewKey={isOpen ? "axes" : "map"}>
          {isOpen && (
            <NolanRows
              id={rowsId}
              horizontal={horizontal}
              vertical={vertical}
              position={position}
              color={getQuadrantColor(quadrants, position)}
              axisScale={axisScale}
              comparison={comparison}
            />
          )}
        </MotionSwap>
        <OpenControl
          ref={controlRef}
          isOpen={isOpen}
          controlsId={rowsId}
          onToggle={toggle}
        />
      </div>
      {contributions && (
        <ContributionsDialog
          contributions={contributions}
          horizontalName={horizontalName}
          verticalName={verticalName}
          position={position}
          quadrants={quadrants}
          centreName={centreName}
          region={region ?? undefined}
          note={note}
          isOpen={isHowOpen}
          onClose={closeHow}
        />
      )}
    </ModuleWrapper>
  );
};

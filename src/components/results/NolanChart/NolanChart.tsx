import { useLingui } from "@lingui/react/macro";
import { ModuleWrapper } from "@/components/shared/ModuleWrapper/ModuleWrapper";
import { MotionSwap } from "@/components/shared/MotionSwap/MotionSwap";
import { getModuleTypeName } from "@/utils/result-modules/getModuleTypeName";
import { getAxisValues } from "@/utils/results/compass/getAxisValues";
import { getQuadrantColor } from "@/utils/results/compass/getQuadrantColor";
import { useMapDescription } from "@/utils/results/compass-title/useMapDescription";
import { useNolanTitle } from "@/utils/results/compass-title/useNolanTitle";
import { getNolanPosition } from "@/utils/results/getNolanPosition";
import { toSingleLine } from "@/utils/text/toSingleLine";
import { NolanMap } from "../NolanMap/NolanMap";
import { QuadrantTitle } from "../QuadrantTitle/QuadrantTitle";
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
  region,
  onStatsClick,
  onInfoClick,
}: NolanChartProps) => {
  const { i18n } = useLingui();
  const { isOpen, rowsId, controlRef, toggle } = useOpenRows();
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
  // The head is the quadrant's chip; with no name to put there it is the
  // name of the type, as for the modules that take a title.
  const plainTitle = title.name || getModuleTypeName("nolan_chart", i18n);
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
          plainTitle
        ) : (
          <QuadrantTitle {...title} look={title.look} />
        )
      }
      ariaLabel={plainTitle}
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
    </ModuleWrapper>
  );
};

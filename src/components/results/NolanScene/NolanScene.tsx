import { useLingui } from "@lingui/react";

import type { ResolvedModuleOf } from "@/components/results/ModuleDrawing/ModuleDrawing.types";
import { NolanMap } from "@/components/results/NolanMap/NolanMap";
import { NolanSceneTitle } from "@/components/results/NolanSceneTitle/NolanSceneTitle";
import { OwnPlace } from "@/components/results/OwnPlace/OwnPlace";
import { SceneStage } from "@/components/results/SceneStage/SceneStage";
import { getAxisValues } from "@/utils/results/compass/getAxisValues";
import { getMapPoint } from "@/utils/results/compass/getMapPoint";
import { getQuadrantColor } from "@/utils/results/compass/getQuadrantColor";
import { toNolanChartProps } from "@/utils/results/compass/toNolanChartProps";
import { hasPlaceNames } from "@/utils/results/compass-title/hasPlaceNames";
import { useMapDescription } from "@/utils/results/compass-title/useMapDescription";
import { useNolanTitle } from "@/utils/results/compass-title/useNolanTitle";
import { getNolanPosition } from "@/utils/results/getNolanPosition";
import { toSingleLine } from "@/utils/text/toSingleLine";
import { LEVEL_LINES, REST_LINE } from "./NolanScene.constants";
import { NolanSceneRow } from "./NolanSceneRow/NolanSceneRow";
import { PointHandle } from "./PointHandle/PointHandle";
import { moveAxis } from "./utils/moveAxis";
import { stepPoint } from "./utils/stepPoint";
import { useScenePoint } from "./utils/useScenePoint";

interface NolanSceneProps {
  module: ResolvedModuleOf<"nolan_chart">;
}

// The compass to play with: the person's own point can be moved over the
// map, and the quadrant, its name and the two axes follow by the rule of the
// result. A dotted line leads back to where the result was.
export const NolanScene = ({ module }: NolanSceneProps) => {
  const { i18n } = useLingui();
  const chart = toNolanChartProps(module);
  const own = getNolanPosition(
    getAxisValues(chart.horizontal),
    getAxisValues(chart.vertical),
  );
  const { point, isMoved, isAtOwn, move, setIsHeld, paceStyle } = useScenePoint(
    own ?? undefined,
  );
  // An axis along which the point was not moved keeps the percents of the card.
  const horizontal =
    point.x === own?.x ? chart.horizontal : moveAxis(chart.horizontal, point.x);
  const vertical =
    point.y === own?.y ? chart.vertical : moveAxis(chart.vertical, point.y);
  const position = getNolanPosition(
    getAxisValues(horizontal),
    getAxisValues(vertical),
  );
  const title = useNolanTitle(position, chart.quadrants, chart.centreName);
  const horizontalName = toSingleLine(horizontal.name);
  const verticalName = toSingleLine(vertical.name);
  const description = useMapDescription({
    title: title.name,
    horizontalName,
    verticalName,
    position,
  });

  if (!own || !position) return null;

  const color = getQuadrantColor(chart.quadrants, position);

  return (
    <div style={paceStyle}>
      <SceneStage
        toy={
          <div className="mx-auto flex w-full max-w-md min-w-0 flex-col gap-4 px-2 md:px-0">
            {hasPlaceNames(chart.quadrants, chart.centreName) && (
              <NolanSceneTitle {...title} />
            )}
            <NolanMap
              description={description}
              horizontalName={horizontalName}
              verticalName={verticalName}
              quadrants={chart.quadrants}
              position={position}
              trail={isMoved ? [own, point] : undefined}
              region={isAtOwn ? chart.region : undefined}
              otherPosition={null}
            >
              {isMoved && <OwnPlace place={getMapPoint(own)} />}
              <PointHandle
                point={point}
                description={description}
                onMove={move}
                onHoldChange={setIsHeld}
              />
            </NolanMap>
          </div>
        }
        controls={
          <>
            <NolanSceneRow
              axis={horizontal}
              direction="horizontal"
              coordinate={position.x}
              lean={position.poles.horizontal}
              color={color}
              axisScale={module.axisScale}
              onStep={(x) => move(stepPoint(point, { x }))}
            />
            <NolanSceneRow
              axis={vertical}
              direction="vertical"
              coordinate={position.y}
              lean={position.poles.vertical}
              color={color}
              axisScale={module.axisScale}
              onStep={(y) => move(stepPoint(point, { y }))}
            />
          </>
        }
        line={i18n._(isMoved ? LEVEL_LINES[position.level] : REST_LINE)}
      />
    </div>
  );
};

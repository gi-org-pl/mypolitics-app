import { ModuleWrapper } from "@/components/shared/ModuleWrapper/ModuleWrapper";
import { OrientationChip } from "@/components/shared/OrientationChip/OrientationChip";
import { UniversalAxis } from "@/components/shared/UniversalAxis/UniversalAxis";
import type { AxisEntry } from "@/types/axis";
import { isNumber } from "@/utils/number/isNumber";
import { hasOrientationTitle } from "@/utils/results/hasOrientationTitle";
import { isAxisEmphasised } from "@/utils/results/isAxisEmphasised";
import { toSingleLine } from "@/utils/text/toSingleLine";
import type { SingleAxisChartProps } from "./SingleAxisChart.types";

export const SingleAxisChart = ({
  orientation,
  value,
  marker,
  comparison,
  comparisons,
  onStatsClick,
  onInfoClick,
}: SingleAxisChartProps) => {
  const entry: AxisEntry = { orientation, value };
  const name = toSingleLine(orientation.name);

  return (
    <ModuleWrapper
      title={
        hasOrientationTitle(orientation) ? (
          <OrientationChip
            name={name}
            imageUrl={orientation.imageUrl}
            color={orientation.color}
            avatar={orientation.avatar}
            look={isAxisEmphasised(entry, marker) ? "emphasised" : "quiet"}
          />
        ) : undefined
      }
      ariaLabel={name}
      onStatsClick={onStatsClick}
      onInfoClick={onInfoClick}
    >
      <UniversalAxis
        start={isNumber(value) ? entry : undefined}
        comparison={comparison}
        group={comparisons}
        marker={marker}
      />
    </ModuleWrapper>
  );
};

import { ModuleWrapper } from "@/components/shared/ModuleWrapper/ModuleWrapper";
import { OrientationChip } from "@/components/shared/OrientationChip/OrientationChip";
import { UniversalAxis } from "@/components/shared/UniversalAxis/UniversalAxis";
import { useDoubleAxisTitle } from "@/utils/results/useDoubleAxisTitle";
import type { DoubleAxisChartProps } from "./DoubleAxisChart.types";

export const DoubleAxisChart = ({
  start,
  end,
  marker,
  comparison,
  comparisons,
  onStatsClick,
  onInfoClick,
}: DoubleAxisChartProps) => {
  const { name, chip } = useDoubleAxisTitle(start, end);

  return (
    <ModuleWrapper
      title={chip ? <OrientationChip {...chip} /> : undefined}
      ariaLabel={name}
      onStatsClick={onStatsClick}
      onInfoClick={onInfoClick}
    >
      <UniversalAxis
        start={start}
        end={end}
        comparison={comparison}
        group={comparisons}
        marker={marker}
        showLabels
      />
    </ModuleWrapper>
  );
};

import { ModuleWrapper } from "@/components/shared/ModuleWrapper/ModuleWrapper";
import { MotionSwap } from "@/components/shared/MotionSwap/MotionSwap";
import { getDrawnGroups } from "@/utils/results/multi-axis/getDrawnGroups";
import { GroupListItem } from "./GroupListItem/GroupListItem";
import type { MultiAxisChartProps } from "./MultiAxisChart.types";
import { OpenGroup } from "./OpenGroup/OpenGroup";
import { getGroupMotionId } from "./utils/getGroupMotionId";
import { useOpenGroup } from "./utils/useOpenGroup";

export const MultiAxisChart = ({
  title,
  groups,
  marker,
  axisScale,
  comparison,
  comparisons,
  onStatsClick,
  onInfoClick,
}: MultiAxisChartProps) => {
  const drawnGroups = getDrawnGroups(groups);
  const {
    openGroup,
    bodyRef,
    openGroupById,
    closeGroup,
    setCloseControlFocused,
  } = useOpenGroup(drawnGroups);

  return (
    <ModuleWrapper
      title={title}
      onStatsClick={onStatsClick}
      onInfoClick={onInfoClick}
    >
      {drawnGroups.length > 0 && (
        <div ref={bodyRef} tabIndex={-1} className="-mx-4 -mb-4 outline-none">
          <MotionSwap
            viewKey={
              openGroup ? getGroupMotionId(openGroup.axes[0].id) : "groups"
            }
          >
            {openGroup ? (
              <OpenGroup
                group={openGroup}
                marker={marker}
                axisScale={axisScale}
                comparison={comparison}
                comparisons={comparisons}
                onClose={closeGroup}
                onCloseControlFocusChange={setCloseControlFocused}
              />
            ) : (
              <ul className="flex flex-col gap-4">
                {drawnGroups.map((group) => (
                  <GroupListItem
                    key={group.axes[0].id}
                    group={group}
                    marker={marker}
                    axisScale={axisScale}
                    comparison={comparison}
                    comparisons={comparisons}
                    onOpen={openGroupById}
                  />
                ))}
              </ul>
            )}
          </MotionSwap>
        </div>
      )}
    </ModuleWrapper>
  );
};

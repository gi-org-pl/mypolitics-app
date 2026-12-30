import { useLingui } from "@lingui/react/macro";

import chevronDownIcon from "@/assets/icons/chevron-down.svg";
import { AxisRow } from "@/components/results/AxisRow/AxisRow";
import type { AxisScale } from "@/types/axis";
import { useLeadTitle } from "@/utils/results/multi-axis/useLeadTitle";
import { GROUP_CONTROL_CLASS_NAME } from "../MultiAxisChart.constants";
import type { AxisComparison, AxisGroup } from "../MultiAxisChart.types";
import { getAxisComparison } from "../utils/getAxisComparison";
import { getAxisGroup } from "../utils/getAxisGroup";
import { getGroupMotionId } from "../utils/getGroupMotionId";
import { useGroupName } from "../utils/useGroupName";
import { PreviewIcons } from "./PreviewIcons/PreviewIcons";

interface GroupListItemProps {
  group: AxisGroup;
  marker?: number | false;
  axisScale?: AxisScale;
  comparison?: AxisComparison;
  comparisons?: AxisComparison[]; // every other of a group
  onOpen: (groupId: string) => void;
}

const FOOT_CLASS_NAME = "border-x border-b border-gi-ash";

export const GroupListItem = ({
  group,
  marker,
  axisScale,
  comparison,
  comparisons,
  onOpen,
}: GroupListItemProps) => {
  const { t } = useLingui();
  const name = useGroupName(group, axisScale);

  const [headline] = group.axes;
  const leadTitle = useLeadTitle(headline, axisScale);

  return (
    <li data-testid="multi-axis-chart-group">
      <div className="px-4">
        <div data-motion-id={getGroupMotionId(headline.id)}>
          <AxisRow
            name={group.name}
            leadName={leadTitle}
            start={headline.start}
            end={headline.end}
            scale={axisScale}
            marker={marker}
            comparison={getAxisComparison(headline, comparison)}
            group={getAxisGroup(headline, comparisons)}
            showLabels
          />
        </div>
      </div>
      {group.axes.length > 1 ? (
        <button
          type="button"
          data-group-id={headline.id}
          aria-expanded={false}
          aria-label={name ? t`Pokaż grupę: ${name}` : t`Pokaż grupę`}
          className={`${GROUP_CONTROL_CLASS_NAME} ${FOOT_CLASS_NAME} grid grid-cols-[1fr_auto_1fr] items-center px-[15px] py-2 before:-inset-y-1.5 hover:bg-gi-ash/50`}
          onClick={() => onOpen(headline.id)}
        >
          <PreviewIcons axes={group.axes} side="start" />
          <img src={chevronDownIcon} alt="" className="mx-3" />
          <PreviewIcons axes={group.axes} side="end" />
        </button>
      ) : (
        <div className={`h-[17px] rounded-b-2xl ${FOOT_CLASS_NAME}`} />
      )}
    </li>
  );
};

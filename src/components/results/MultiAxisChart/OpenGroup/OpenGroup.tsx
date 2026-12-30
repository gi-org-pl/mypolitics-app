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
import { GroupMarker } from "./GroupMarker/GroupMarker";

interface OpenGroupProps {
  group: AxisGroup;
  marker?: number | false;
  axisScale?: AxisScale;
  comparison?: AxisComparison;
  comparisons?: AxisComparison[]; // every other of a group
  onClose: () => void;
  onCloseControlFocusChange?: (isFocused: boolean) => void;
}

export const OpenGroup = ({
  group,
  marker,
  axisScale,
  comparison,
  comparisons,
  onClose,
  onCloseControlFocusChange,
}: OpenGroupProps) => {
  const { t } = useLingui();
  const name = useGroupName(group, axisScale);

  const [headline, ...otherAxes] = group.axes;
  const leadTitle = useLeadTitle(headline, axisScale);

  return (
    <>
      <div
        data-testid="multi-axis-chart-open-group"
        className="flex flex-col gap-3 px-4 pb-4"
      >
        <div data-motion-id={getGroupMotionId(headline.id)}>
          <AxisRow
            name={group.name}
            leadName={leadTitle}
            start={headline.start}
            end={headline.end}
            scale={axisScale}
            marker={false}
            comparison={getAxisComparison(headline, comparison)}
            group={getAxisGroup(headline, comparisons)}
            showLabels
          />
        </div>
        <div className="relative flex flex-col gap-3">
          <hr className="-mx-4 -mb-px border-gi-ash" />
          {otherAxes.map((axis) => (
            <AxisRow
              key={axis.id}
              start={axis.start}
              end={axis.end}
              scale={axisScale}
              marker={false}
              comparison={getAxisComparison(axis, comparison)}
              group={getAxisGroup(axis, comparisons)}
              showLabels
            />
          ))}
          <GroupMarker marker={marker} />
        </div>
      </div>
      <button
        type="button"
        data-group-close
        aria-expanded
        aria-label={
          name ? t`Wróć do grup, zamknij grupę: ${name}` : t`Wróć do grup`
        }
        className={`${GROUP_CONTROL_CLASS_NAME} flex h-[33px] items-center justify-center bg-gi-ash before:-top-3 before:bottom-0 hover:bg-gi-dark-ash`}
        onClick={onClose}
        onFocus={() => onCloseControlFocusChange?.(true)}
        onBlur={() => onCloseControlFocusChange?.(false)}
      >
        <img src={chevronDownIcon} alt="" className="rotate-180" />
      </button>
    </>
  );
};

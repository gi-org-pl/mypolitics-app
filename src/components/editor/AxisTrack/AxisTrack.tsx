import { useLingui } from "@lingui/react/macro";

import { AXIS_SIDES } from "@/constants/axis";
import { AXIS_KINDS } from "@/constants/quiz-draft";

import { AxisEnd } from "./AxisEnd/AxisEnd";
import type { AxisTrackProps } from "./AxisTrack.types";

// The axis itself: a rounded grey track with a mark at its centre, and its
// two ends over the track's ends - the start at the left, the end at the
// right. An orientation can stand at one end only. The outline axis draws
// the track dashed on white.
export const AxisTrack = ({
  axis,
  name,
  groups,
  isPhone,
  isOutline = false,
  onSideChange,
}: AxisTrackProps) => {
  const { i18n } = useLingui();
  const definition = Object.hasOwn(AXIS_KINDS, axis.kind)
    ? AXIS_KINDS[axis.kind]
    : undefined;

  return (
    <div className="relative flex items-start justify-between gap-4">
      <span
        aria-hidden
        data-testid="axis-track"
        className={`absolute inset-x-0 top-2.25 h-5.5 rounded-[11px] border border-gi-primary/30 ${isOutline ? "border-dashed bg-white" : "bg-gi-ash"}`}
      >
        <span className="absolute inset-y-0 left-1/2 w-px bg-gi-primary/30" />
      </span>
      {AXIS_SIDES.map((side) => {
        const label = definition ? i18n._(definition.sideLabels[side]) : side;
        const other = side === "start" ? "end" : "start";

        return (
          <AxisEnd
            key={side}
            axisId={axis.id}
            side={side}
            label={label}
            targetName={`${name} · ${label}`}
            isSingle={definition?.sideLimit === 1}
            orientations={axis.sides[side]}
            otherIds={axis.sides[other].map(({ id }) => id)}
            groups={groups}
            isPhone={isPhone}
            onChange={(ids) => onSideChange(side, ids)}
          />
        );
      })}
    </div>
  );
};

import { useCallback } from "react";

import { OrientationSlot } from "@/components/shared/OrientationSlot/OrientationSlot";
import { getAxisEndTargetId } from "@/utils/editor-dnd/getAxisEndTargetId";
import { useDropTarget } from "@/utils/editor-dnd/useDropTarget";
import { useOrientationPicker } from "@/utils/menu/useOrientationPicker";
import { OrientationPickerOverlay } from "../../OrientationPickerOverlay/OrientationPickerOverlay";
import type { AxisEndProps } from "./AxisEnd.types";
import { AxisEndStack } from "./AxisEndStack/AxisEndStack";

// One end of an axis, and where its orientations are dropped and picked. On
// the track it shows the end's first orientation - a pill with remove, or
// the round avatar on a phone - or the empty slot. A compass axis has the
// end's name under the track, then the end's further orientations and a
// plus once it has its first one. A pill over the end marks where it lands;
// the orientation of the other end is refused with a red edge. The plus and
// a phone's avatars open the picker: one pick on a regular axis, a list on
// a compass, without what stands at the other end.
export const AxisEnd = ({
  axisId,
  side,
  label,
  targetName,
  isSingle,
  orientations,
  otherIds,
  groups,
  isPhone,
  onChange,
}: AxisEndProps) => {
  const ids = orientations.map(({ id }) => id);
  const target = useDropTarget(
    getAxisEndTargetId(axisId, side),
    targetName,
    ids,
    otherIds,
  );
  const picker = useOrientationPicker();
  const { setNodeRef } = target;
  const { areaRef } = picker;
  const setArea = useCallback(
    (element: HTMLDivElement | null) => {
      setNodeRef(element);
      areaRef.current = element;
    },
    [setNodeRef, areaRef],
  );
  const [first, ...rest] = orientations;
  const hasStack = !isSingle && Boolean(first);

  return (
    <div
      ref={setArea}
      data-refused={target.isRefused || undefined}
      className={`relative flex max-w-[calc(50%-0.5rem)] min-w-0 flex-col gap-3 rounded-3xl ${side === "end" ? "items-end" : "items-start"} ${target.isRefused ? "outline-2 outline-offset-4 outline-dashed outline-gi-red" : ""}`}
    >
      <OrientationSlot
        orientations={first ? [first] : []}
        isSingle
        isCompact={isPhone}
        isDropTarget={target.isOver && !hasStack}
        targetName={targetName}
        onAdd={picker.open}
        onRemove={(id) => onChange(ids.filter((each) => each !== id))}
      />
      {!isSingle && (
        <AxisEndStack
          label={label}
          side={side}
          orientations={rest}
          hasFirst={hasStack}
          isDropTarget={target.isOver && hasStack}
          isPhone={isPhone}
          targetName={targetName}
          onAdd={picker.open}
          onRemove={(id) => onChange(ids.filter((each) => each !== id))}
        />
      )}
      {picker.isOpen && (
        <OrientationPickerOverlay
          pickerRef={picker.pickerRef}
          align={side}
          targetName={targetName}
          groups={groups}
          excludedIds={otherIds}
          selectedIds={ids}
          isSingle={isSingle}
          isPhone={isPhone}
          onDone={(picked) => {
            onChange(picked);
            picker.close();
          }}
          onClose={picker.close}
        />
      )}
    </div>
  );
};

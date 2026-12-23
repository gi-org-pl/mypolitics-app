import { useRef } from "react";

import { useRemovalFocus } from "@/utils/dom/useRemovalFocus";

import { OrientationPill } from "../OrientationPill/OrientationPill";
import type { OrientationSlotProps } from "./OrientationSlot.types";
import { OrientationSlotAdd } from "./OrientationSlotAdd/OrientationSlotAdd";
import { OrientationSlotCompact } from "./OrientationSlotCompact/OrientationSlotCompact";
import { getSlotLayoutClassName } from "./utils/getSlotLayoutClassName";

// One place where orientations go - an answer, an axis end, a module: the
// pills placed there and an empty slot to add one, by dropping a pill or
// with the plus, which opens the picker. The same component everywhere.
// On a phone's axis end, and in a module's settings, the pills are round
// avatars, each opening the picker. A compass end under the track stacks
// them, the plus last and round even while the stack is empty, since the
// end's label stands above. A pill taken off leaves the focus to the remove
// button of the pill beside it, the last one to the plus.
export const OrientationSlot = ({
  orientations,
  onAdd,
  onRemove,
  isSingle = false,
  isDropTarget = false,
  isCompact = false,
  isStacked = false,
  align = "start",
  targetName,
}: OrientationSlotProps) => {
  const slotRef = useRef<HTMLDivElement>(null);
  const ids = orientations.map(({ id }) => id);
  const removal = useRemovalFocus(
    ids,
    (id) =>
      slotRef.current?.querySelectorAll("button")[
        id === undefined ? 0 : ids.indexOf(id)
      ],
  );
  const canAdd = !(isSingle && orientations.length > 0);

  if (isCompact && isSingle && !isStacked) {
    return (
      <OrientationSlotCompact
        orientation={orientations[0]}
        onAdd={onAdd}
        isDropTarget={isDropTarget}
        targetName={targetName}
      />
    );
  }

  return (
    <div
      ref={slotRef}
      data-testid="orientation-slot"
      data-drop-target={isDropTarget || undefined}
      className={`flex w-full gap-2 rounded-3xl ${getSlotLayoutClassName(isStacked, align)} ${isDropTarget && !canAdd ? "outline-2 -outline-offset-2 outline-dashed outline-gi-primary" : ""}`}
    >
      {orientations.map((orientation) =>
        isCompact ? (
          <OrientationSlotCompact
            key={orientation.id}
            orientation={orientation}
            onAdd={onAdd}
            isDropTarget={false}
            targetName={targetName}
          />
        ) : (
          <OrientationPill
            key={orientation.id}
            orientation={orientation}
            variant="target"
            onRemove={() => {
              removal.expect(orientation.id);
              onRemove(orientation.id);
            }}
          />
        ),
      )}
      {canAdd &&
        (isCompact ? (
          <OrientationSlotCompact
            onAdd={onAdd}
            isDropTarget={isDropTarget}
            targetName={targetName}
          />
        ) : (
          <OrientationSlotAdd
            isWide={orientations.length === 0 && !isStacked}
            isDropTarget={isDropTarget}
            onAdd={onAdd}
            targetName={targetName}
          />
        ))}
    </div>
  );
};

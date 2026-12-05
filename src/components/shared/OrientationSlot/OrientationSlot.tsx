import { OrientationPill } from "../OrientationPill/OrientationPill";
import type { OrientationSlotProps } from "./OrientationSlot.types";
import { OrientationSlotAdd } from "./OrientationSlotAdd/OrientationSlotAdd";
import { OrientationSlotCompact } from "./OrientationSlotCompact/OrientationSlotCompact";

// One place where orientations go - an answer, an axis end, a module: the
// pills placed there and an empty slot to add one, by dropping a pill or
// with the plus, which opens the picker. The same component everywhere.
export const OrientationSlot = ({
  orientations,
  onAdd,
  onRemove,
  isSingle = false,
  isDropTarget = false,
  isCompact = false,
  targetName,
}: OrientationSlotProps) => {
  if (isCompact) {
    return (
      <OrientationSlotCompact
        orientation={orientations[0]}
        onAdd={onAdd}
        isDropTarget={isDropTarget}
        targetName={targetName}
      />
    );
  }

  const canAdd = !(isSingle && orientations.length > 0);

  return (
    <div
      data-testid="orientation-slot"
      data-drop-target={isDropTarget || undefined}
      className={`flex w-full flex-wrap items-center gap-2 rounded-3xl ${isDropTarget && !canAdd ? "outline-2 -outline-offset-2 outline-dashed outline-gi-primary" : ""}`}
    >
      {orientations.map((orientation) => (
        <OrientationPill
          key={orientation.id}
          orientation={orientation}
          variant="target"
          onRemove={() => onRemove(orientation.id)}
        />
      ))}
      {canAdd && (
        <OrientationSlotAdd
          isWide={orientations.length === 0}
          isDropTarget={isDropTarget}
          onAdd={onAdd}
          targetName={targetName}
        />
      )}
    </div>
  );
};

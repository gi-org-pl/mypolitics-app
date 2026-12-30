import { ThingChip } from "./ThingChip/ThingChip";
import type { ThingPickerProps } from "./ThingPicker.types";
import { useHasMoreRows } from "./utils/useHasMoreRows";
import { useShownPick } from "./utils/useShownPick";

// What the dialog can explain, when there is more than one: over the picture
// from the tablet up, in rows that scroll once there are too many, and on a
// phone at the bottom edge of the sheet, as one row that is swiped and keeps
// the picked thing in view. Two things share the row.
export const ThingPicker = ({
  label,
  things,
  picked,
  onPick,
}: ThingPickerProps) => {
  const rowRef = useShownPick(picked);
  const isPair = things.length === 2;
  const longClassName = useHasMoreRows(rowRef, things.length)
    ? "md:max-h-32 md:mask-b-from-[calc(100%-1.75rem)] md:pb-7"
    : "";

  if (things.length < 2) return null;

  return (
    <div className="z-20 shrink-0 max-md:sticky max-md:-bottom-[23px] max-md:order-last max-md:-mx-[23px] max-md:mt-auto max-md:-mb-[23px] max-md:border-t max-md:border-gi-ash max-md:bg-white max-md:pb-[env(safe-area-inset-bottom)] md:mb-4">
      <div
        ref={rowRef}
        role="group"
        aria-label={label}
        className={`relative flex gap-2 [scrollbar-width:none] max-md:overflow-x-auto max-md:px-4 max-md:py-2 md:-m-1 md:flex-wrap md:overflow-y-auto md:p-1 md:[scrollbar-width:thin] ${longClassName}`}
      >
        {things.map((thing) => (
          <ThingChip
            key={thing.id}
            thing={thing}
            isPicked={thing.id === picked}
            isHalf={isPair}
            onPick={() => onPick(thing.id)}
          />
        ))}
      </div>
    </div>
  );
};

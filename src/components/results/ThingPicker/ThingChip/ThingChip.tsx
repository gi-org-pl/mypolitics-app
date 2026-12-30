import { CategoryNumber } from "@/components/results/CategoryNumber/CategoryNumber";
import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { TINT_CLASS_NAME } from "@/constants/motion";

import type { PickerThing } from "../ThingPicker.types";

interface ThingChipProps {
  thing: PickerThing;
  isPicked: boolean;
  isHalf: boolean; // it shares the row with one other
  onPick: () => void;
}

// One thing to pick, by its picture or its number, and its name. A thing the
// result does not have is dashed and grey, as an empty place. The two halves
// of a row are equal until a word would break; on the narrowest phones they
// give up their pictures, so that both names fit.
export const ThingChip = ({
  thing: {
    name,
    label,
    imageUrl,
    color,
    avatar,
    number,
    hasPicture = true,
    isMissing = false,
  },
  isPicked,
  isHalf,
  onPick,
}: ThingChipProps) => {
  const edgeClassName = isMissing
    ? "border-dashed border-gi-primary/40"
    : "border-gi-primary/20";

  return (
    <button
      type="button"
      aria-pressed={isPicked}
      aria-label={label}
      onClick={onPick}
      className={`flex min-h-11 cursor-pointer items-center rounded-3xl border py-1 text-left text-sm leading-4 font-bold md:min-h-10 ${hasPicture ? "pl-1.5" : "pl-4"} ${isHalf ? "min-w-min flex-1 gap-1.5 pr-3 max-[359px]:justify-center max-[359px]:pl-3" : "max-w-64 min-w-0 gap-2 pr-4 max-md:shrink-0"} ${isPicked ? "border-gi-primary bg-gi-primary text-white forced-colors:border-3" : `bg-white text-gi-primary hover:bg-gi-ash ${edgeClassName}`} -outline-offset-2 ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
    >
      {hasPicture && (
        <span
          className={`flex size-8 shrink-0 items-center justify-center rounded-full bg-white p-0.5 md:size-7 ${isMissing ? "opacity-60 grayscale" : ""} ${isHalf ? "max-[359px]:hidden" : ""}`}
        >
          {number === undefined ? (
            <OrientationAvatar
              imageUrl={imageUrl}
              color={color}
              avatar={avatar}
              size="fill"
            />
          ) : (
            <CategoryNumber
              number={number}
              color={color ?? "var(--color-gi-primary)"}
            />
          )}
        </span>
      )}
      <span className="min-w-0 wrap-break-word">{name}</span>
    </button>
  );
};

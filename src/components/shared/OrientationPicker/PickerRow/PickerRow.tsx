import { toSingleLine } from "@/utils/text/toSingleLine";

import { OrientationAvatar } from "../../OrientationAvatar/OrientationAvatar";
import type { PickerRowProps } from "./PickerRow.types";

// One orientation of the picker: its avatar, its name, and a checkbox - or
// a radio on a regular axis end. The whole row is the control; pressing the
// checked radio picks it again. Its background fades in and out with the
// tick, in the 300 ms of the app's other selections.
export const PickerRow = ({
  orientation,
  type,
  isChecked,
  onChange,
}: PickerRowProps) => (
  <label
    className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl px-2 py-1.5 transition-colors duration-300 ease-in-out hover:bg-gi-ash motion-reduce:transition-none ${isChecked ? "bg-gi-ash" : ""}`}
  >
    <OrientationAvatar
      imageUrl={orientation.imageUrl}
      color={orientation.color}
      size="pill"
    />
    <span className="min-w-0 flex-1 text-base leading-6 font-bold wrap-break-word text-gi-primary">
      {toSingleLine(orientation.name)}
    </span>
    <input
      type={type}
      name={type === "radio" ? "orientation-picker" : undefined}
      checked={isChecked}
      onChange={onChange}
      // A checked radio fires no change when it is pressed again: on a
      // regular axis end that is how the current orientation is kept.
      onClick={type === "radio" && isChecked ? onChange : undefined}
      className="size-5 shrink-0 accent-gi-primary"
    />
  </label>
);

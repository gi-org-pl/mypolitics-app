import { Checkbox } from "@gi-org-pl/athena";

import { toSingleLine } from "@/utils/text/toSingleLine";

import { OrientationAvatar } from "../OrientationAvatar/OrientationAvatar";
import type { OrientationChoiceRowProps } from "./OrientationChoiceRow.types";

// One orientation to choose: its avatar, its name, and Athena's big
// checkbox - or a radio where one is chosen (a regular axis end in the
// picker, the orientation an axis end keeps when its type changes). The whole row is the label of
// its control, which takes its name from the row; pressing the checked radio
// picks it again. Its background fades in and out with the
// tick, in the 300 ms of the app's other selections.
export const OrientationChoiceRow = ({
  orientation,
  type,
  isChecked,
  onChange,
  groupName = "orientation-picker",
}: OrientationChoiceRowProps) => (
  <label
    className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl px-2 py-1.5 transition-colors duration-300 ease-in-out hover:bg-gi-ash motion-reduce:transition-none ${isChecked ? "bg-gi-ash" : ""}`}
  >
    <OrientationAvatar
      imageUrl={orientation.imageUrl}
      avatar={orientation.avatar}
      color={orientation.color}
      size="pill"
    />
    <span className="min-w-0 flex-1 text-base leading-6 font-bold wrap-break-word text-gi-primary">
      {toSingleLine(orientation.name)}
    </span>
    {type === "checkbox" ? (
      <Checkbox size="big" checked={isChecked} onCheckedChange={onChange} />
    ) : (
      <input
        type="radio"
        name={groupName}
        checked={isChecked}
        onChange={onChange}
        // A checked radio fires no change when it is pressed again: on a
        // regular axis end that is how the current orientation is kept.
        onClick={isChecked ? onChange : undefined}
        className="size-5 shrink-0 accent-gi-primary"
      />
    )}
  </label>
);

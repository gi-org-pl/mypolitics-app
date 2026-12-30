import { useLingui } from "@lingui/react/macro";

import { TINT_CLASS_NAME } from "@/constants/motion";
import { StartModeIllustration } from "../StartModeIllustration/StartModeIllustration";
import { START_MODE_TEXTS } from "./StartModeCard.constants";
import type { StartModeCardProps } from "./StartModeCard.types";

// One way to start: its picture, its name and its line, the whole card the
// label of its radio. The chosen card has a 2 px border; the extra pixel is
// drawn inside, so nothing moves. On a phone, and as a row at every size,
// the picture stands beside the text.
export const StartModeCard = ({
  mode,
  groupName,
  isChecked,
  onSelect,
  isRow = false,
}: StartModeCardProps) => {
  const { i18n } = useLingui();
  const { name, line } = START_MODE_TEXTS[mode];

  return (
    <label
      className={`flex cursor-pointer items-center rounded-2xl border bg-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-gi-primary has-focus-visible:outline-solid ${isRow ? "gap-3 p-3" : "gap-4 p-4 md:flex-col md:items-start md:gap-3"} ${isChecked ? "border-gi-primary ring-1 ring-gi-primary ring-inset" : "border-gi-dark-ash hover:bg-gi-ash"} ${TINT_CLASS_NAME}`}
    >
      <input
        type="radio"
        name={groupName}
        checked={isChecked}
        onChange={onSelect}
        className="sr-only"
      />
      <StartModeIllustration mode={mode} isSmall={isRow} />
      <span className="flex min-w-0 flex-col gap-1">
        <span className="text-base leading-5 font-bold text-gi-primary">
          {i18n._(name)}
        </span>
        <span className="text-sm leading-5 text-gi-primary/70">
          {i18n._(line)}
        </span>
      </span>
    </label>
  );
};

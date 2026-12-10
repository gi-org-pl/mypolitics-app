import { useId } from "react";

import { ToggleChip } from "@/components/shared/ToggleChip/ToggleChip";
import type { QuizFilterGroupProps } from "./QuizFilterGroup.types";

// One question of the filters ("Ile masz czasu") with its options as chips
// that wrap onto more lines; the heading names the group for assistive
// technology.
export const QuizFilterGroup = <Value extends string>({
  heading,
  options,
  onToggle,
}: QuizFilterGroupProps<Value>) => {
  const headingId = useId();

  return (
    <div
      role="group"
      aria-labelledby={headingId}
      className="flex flex-col gap-2"
    >
      <h3
        id={headingId}
        className="text-sm leading-5 font-bold text-gi-primary"
      >
        {heading}
      </h3>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <ToggleChip
            key={option.value}
            label={option.label}
            count={option.count}
            isChosen={option.isChosen}
            onClick={() => onToggle(option.value)}
          />
        ))}
      </div>
    </div>
  );
};

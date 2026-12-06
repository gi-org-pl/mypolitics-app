import { useLingui } from "@lingui/react/macro";
import { useRef } from "react";

import { QuizExampleChip } from "./QuizExampleChip/QuizExampleChip";
import type { QuizExampleChipsProps } from "./QuizExampleChips.types";
import { useActiveChipInView } from "./utils/useActiveChipInView";

// The switch between the examples, one big chip each. On a phone the chips
// form one row that scrolls, with the active one in view; from the tablet up
// they wrap and are centred.
export const QuizExampleChips = ({
  examples,
  activeIndex,
  onSelect,
}: QuizExampleChipsProps) => {
  const { t } = useLingui();
  const rowRef = useRef<HTMLDivElement>(null);

  useActiveChipInView(rowRef, activeIndex);

  return (
    <div
      ref={rowRef}
      role="group"
      aria-label={t`Przykładowe wyniki`}
      className="relative -mx-4 flex w-[calc(100%+2rem)] snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 py-1 [scrollbar-width:none] md:mx-0 md:w-auto md:flex-wrap md:justify-center md:overflow-visible md:px-0"
    >
      {examples.map(({ seed, leader }, index) => (
        <QuizExampleChip
          key={seed}
          leader={leader}
          number={index + 1}
          isActive={index === activeIndex}
          onSelect={() => onSelect(index)}
        />
      ))}
    </div>
  );
};

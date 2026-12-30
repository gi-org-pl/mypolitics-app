import { useLingui } from "@lingui/react/macro";

import { QUIZ_EXAMPLES_PICKER_CLASS_NAME } from "@/constants/quiz-landing-layout";

import { QuizExampleChip } from "./QuizExampleChip/QuizExampleChip";
import type { QuizExampleChipsProps } from "./QuizExampleChips.types";

// The picker of the examples. On a phone the examples are big symbols side by
// side, all in view; from the tablet up chips with names, wrapping and
// centred.
export const QuizExampleChips = ({
  examples,
  activeIndex,
  onSelect,
}: QuizExampleChipsProps) => {
  const { t } = useLingui();

  return (
    <div
      role="group"
      aria-label={t`Przykładowe wyniki`}
      className={QUIZ_EXAMPLES_PICKER_CLASS_NAME}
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

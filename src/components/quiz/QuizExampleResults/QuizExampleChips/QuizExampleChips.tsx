import { useLingui } from "@lingui/react/macro";
import { useRef } from "react";

import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { FOCUS_CLASS_NAME } from "@/constants/focus";

import { useActiveChipInView } from "../utils/useActiveChipInView";
import type { QuizExampleChipsProps } from "./QuizExampleChips.types";

const CHIP_CLASS_NAME = `flex h-14 shrink-0 snap-center items-center gap-3 rounded-full border pr-5 pl-2 text-lg leading-none font-bold transition-colors ${FOCUS_CLASS_NAME}`;
const ACTIVE_CLASS_NAME = "border-gi-primary bg-gi-primary text-white";
const IDLE_CLASS_NAME =
  "border-gi-primary/10 bg-white text-gi-primary hover:bg-gi-ash";

// The switch between the examples: one big chip each, with the avatar of
// what leads it (40 px), or a disc in its colour (32 px) for a quiz without
// avatars. The active one is filled. On a phone the chips form one row that
// scrolls, with the active one in view; from the tablet up they wrap.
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
      className="-mx-4 flex w-[calc(100%+2rem)] snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 py-1 [scrollbar-width:none] md:mx-0 md:w-auto md:flex-wrap md:justify-center md:overflow-visible md:px-0"
    >
      {examples.map(({ seed, leader }, index) => {
        const number = index + 1;

        return (
          <button
            key={seed}
            type="button"
            aria-pressed={index === activeIndex}
            onClick={() => onSelect(index)}
            className={`${CHIP_CLASS_NAME} ${index === activeIndex ? ACTIVE_CLASS_NAME : IDLE_CLASS_NAME}`}
          >
            <OrientationAvatar
              imageUrl={leader?.imageUrl}
              color={leader?.color}
              size={leader?.imageUrl ? "large" : "regular"}
            />
            {leader?.name ?? t`Przykład ${number}`}
          </button>
        );
      })}
    </div>
  );
};

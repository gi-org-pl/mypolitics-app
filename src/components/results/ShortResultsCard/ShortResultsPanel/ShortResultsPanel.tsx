import type { CSSProperties, ReactNode } from "react";

import { QuizBackground } from "@/components/quiz/QuizBackground/QuizBackground";
import type { QuizBackgroundSource } from "@/types/quiz-background";

import {
  CARD_BACKGROUND_FRAME,
  PANEL_BLUR_CLASS_NAME,
} from "../ShortResultsCard.constants";
import { getPanelFade } from "../utils/getPanelFade";

interface ShortResultsPanelProps {
  background: QuizBackgroundSource;
  hasBlocks: boolean; // false: the white text of the identity reaches down to the footer
  programmes: number; // whose signs stand under the footer
  children: ReactNode;
}

// The frosted glass the content of the card stands on: the background behind
// it out of focus, whiter towards the bottom, with a thin light edge.
export const ShortResultsPanel = ({
  background,
  hasBlocks,
  programmes,
  children,
}: ShortResultsPanelProps) => {
  const { start, end } = getPanelFade(hasBlocks, programmes);

  return (
    <div className="relative isolate flex flex-1 flex-col gap-3 overflow-hidden rounded-3xl p-3">
      <div className={`-z-10 ${PANEL_BLUR_CLASS_NAME}`}>
        <QuizBackground
          {...background}
          mode="dark"
          frame={CARD_BACKGROUND_FRAME}
        />
      </div>
      <span
        data-testid="short-results-panel-fade"
        className="absolute inset-0 -z-10 bg-linear-to-b from-white/10 via-white/25 via-[percentage:var(--fade-start)] to-white/90 to-[percentage:var(--fade-end)]"
        style={{ "--fade-start": start, "--fade-end": end } as CSSProperties}
      />
      <span className="absolute inset-0 -z-10 rounded-3xl border border-white/20" />
      {children}
    </div>
  );
};

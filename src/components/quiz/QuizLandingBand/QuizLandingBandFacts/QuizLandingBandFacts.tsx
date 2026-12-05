import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { QuizLandingBandFactsProps } from "./QuizLandingBandFacts.types";

// The facts of the quiz as chips on the band: a hairline of white, the icon
// and the fact. Nothing to press.
export const QuizLandingBandFacts = ({ facts }: QuizLandingBandFactsProps) =>
  facts.length === 0 ? null : (
    <ul className="flex flex-wrap gap-2">
      {facts.map((fact) => (
        <li
          key={fact.key}
          className="flex min-h-10 items-center gap-2 rounded-full border border-white/25 px-2.75 py-2 text-base leading-none font-bold tracking-[-0.01em] text-white"
        >
          <span
            aria-hidden="true"
            className={`${ICON_MASK_CLASS_NAME} size-4 mask-contain forced-colors:bg-[color:CanvasText]`}
            style={getIconMaskStyle(fact.icon)}
          />
          {fact.label}
        </li>
      ))}
    </ul>
  );

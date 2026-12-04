import { useLingui } from "@lingui/react/macro";

import { AnimatedHeight } from "@/components/shared/AnimatedHeight/AnimatedHeight";
import { UniversalAxis } from "@/components/shared/UniversalAxis/UniversalAxis";
import { ILLUSTRATION_STEP_MS } from "@/constants/illustration";
import { useAutoStep } from "@/utils/motion/useAutoStep";
import {
  ARCHETYPE_LEADER,
  ARCHETYPE_RANKING,
} from "./ArchetypeIllustration.constants";

// The closest orientation leads, with its bar; the ranking opens under it,
// past a line, with the others, each a shorter bar.
export const ArchetypeIllustration = () => {
  const { t } = useLingui();
  const isRankingOpen = useAutoStep(2, ILLUSTRATION_STEP_MS) === 1;

  return (
    <div
      role="img"
      aria-label={t`Najbliższa orientacja prowadzi, pozostałe są uszeregowane pod nią.`}
      className="w-full min-w-0"
    >
      <AnimatedHeight>
        <div className="flex w-full min-w-0 flex-col gap-3">
          <UniversalAxis
            start={ARCHETYPE_LEADER}
            marker={false}
            showValues={false}
          />
          {isRankingOpen && (
            <ol
              data-testid="archetype-illustration-ranking"
              className="flex w-full min-w-0 flex-col gap-2 border-t border-gi-ash pt-3"
            >
              {ARCHETYPE_RANKING.map((entry) => (
                <li key={entry.orientation.id} className="min-w-0">
                  <UniversalAxis
                    start={entry}
                    marker={false}
                    showValues={false}
                  />
                </li>
              ))}
            </ol>
          )}
        </div>
      </AnimatedHeight>
    </div>
  );
};

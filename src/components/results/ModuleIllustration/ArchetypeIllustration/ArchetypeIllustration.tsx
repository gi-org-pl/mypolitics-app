import { useLingui } from "@lingui/react/macro";

import { UniversalAxis } from "@/components/shared/UniversalAxis/UniversalAxis";
import {
  ILLUSTRATION_REVEAL_CLASS_NAME,
  ILLUSTRATION_STEP_MS,
} from "@/constants/illustration";
import { useAutoStep } from "@/utils/motion/useAutoStep";
import {
  ARCHETYPE_LEADER,
  ARCHETYPE_RANKING,
} from "./ArchetypeIllustration.constants";
import { ArchetypeIllustrationRow } from "./ArchetypeIllustrationRow/ArchetypeIllustrationRow";

// The closest orientation leads, with its bar; the ranking opens under it,
// past a line, with the others, each a shorter bar. The ranking holds its
// place from the start and fades in, so the picture keeps its height and the
// text under it does not move.
export const ArchetypeIllustration = () => {
  const { t } = useLingui();
  const isRankingOpen = useAutoStep(2, ILLUSTRATION_STEP_MS) === 1;

  return (
    <div
      role="img"
      aria-label={t`Najbliższa orientacja prowadzi, pozostałe są uszeregowane pod nią.`}
      className="flex w-full min-w-0 flex-col gap-3"
    >
      <UniversalAxis
        start={ARCHETYPE_LEADER}
        marker={false}
        showValues={false}
      />
      <ol
        data-testid="archetype-illustration-ranking"
        data-state={isRankingOpen ? "open" : "closed"}
        className={`${ILLUSTRATION_REVEAL_CLASS_NAME} flex flex-col gap-2 border-t border-gi-ash pt-3 ${isRankingOpen ? "opacity-100" : "opacity-0"}`}
      >
        {ARCHETYPE_RANKING.map((entry) => (
          <ArchetypeIllustrationRow key={entry.orientation.id} entry={entry} />
        ))}
      </ol>
    </div>
  );
};

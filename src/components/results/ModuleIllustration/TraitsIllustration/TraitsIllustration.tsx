import { useLingui } from "@lingui/react/macro";
import { ILLUSTRATION_STEP_MS } from "@/constants/illustration";
import { useAutoStep } from "@/utils/motion/useAutoStep";
import { EARNED_PILL_IDS, TRAIT_PILLS } from "./TraitsIllustration.constants";
import { TraitsIllustrationPill } from "./TraitsIllustrationPill/TraitsIllustrationPill";

// A row of traits: the earned ones light up in their colour one after the
// other, the others stay grey.
export const TraitsIllustration = () => {
  const { t } = useLingui();
  const lit = useAutoStep(EARNED_PILL_IDS.length + 1, ILLUSTRATION_STEP_MS);
  const litIds = EARNED_PILL_IDS.slice(0, lit);

  return (
    <div
      role="img"
      aria-label={t`Cechy: zdobyte świecą w swoim kolorze, pozostałe zostają szare.`}
      className="flex w-full min-w-0 flex-wrap gap-2.5"
    >
      {TRAIT_PILLS.map((pill) => (
        <TraitsIllustrationPill
          key={pill.id}
          pill={pill}
          isEarned={litIds.includes(pill.id)}
        />
      ))}
    </div>
  );
};

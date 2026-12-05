import { useLingui } from "@lingui/react/macro";
import { ILLUSTRATION_STEP_MS } from "@/constants/illustration";
import { useAutoStep } from "@/utils/motion/useAutoStep";
import { RANKING_ROWS } from "./HorizontalBarIllustration.constants";
import { HorizontalBarIllustrationRow } from "./HorizontalBarIllustrationRow/HorizontalBarIllustrationRow";

// A ranking: one row per orientation, its bar as long as the closeness, the
// closest first. The bars fill from empty to their values.
export const HorizontalBarIllustration = () => {
  const { t } = useLingui();
  const isFilled = useAutoStep(2, ILLUSTRATION_STEP_MS) === 1;

  return (
    <ol
      aria-label={t`Ranking: paski od najbliższej do najdalszej orientacji.`}
      className="flex w-full min-w-0 flex-col gap-3"
    >
      {RANKING_ROWS.map(({ orientation, value }) => (
        <HorizontalBarIllustrationRow
          key={orientation.id}
          orientation={orientation}
          value={isFilled ? value : 0}
        />
      ))}
    </ol>
  );
};

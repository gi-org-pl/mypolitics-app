import { useLingui } from "@lingui/react/macro";

import { AnimatedHeight } from "@/components/shared/AnimatedHeight/AnimatedHeight";
import { ILLUSTRATION_STEP_MS } from "@/constants/illustration";
import { useAutoStep } from "@/utils/motion/useAutoStep";
import { MULTI_AXIS_GROUP } from "./MultiAxisIllustration.constants";
import { MultiAxisIllustrationAxis } from "./MultiAxisIllustrationAxis/MultiAxisIllustrationAxis";

// A group of axes: its main axis, then the group opened, with the narrower
// axes of the same group under the main one.
export const MultiAxisIllustration = () => {
  const { t } = useLingui();
  const isOpen = useAutoStep(2, ILLUSTRATION_STEP_MS) === 1;
  const [headline, ...narrower] = MULTI_AXIS_GROUP;

  return (
    <div
      role="img"
      aria-label={t`Grupa osi: główna oś, a po otwarciu węższe osie tej samej grupy.`}
      className="w-full min-w-0"
    >
      <AnimatedHeight>
        <div className="flex w-full min-w-0 flex-col gap-3">
          <MultiAxisIllustrationAxis axis={headline} />
          {isOpen &&
            narrower.map((axis) => (
              <MultiAxisIllustrationAxis key={axis.id} axis={axis} isNarrow />
            ))}
        </div>
      </AnimatedHeight>
    </div>
  );
};

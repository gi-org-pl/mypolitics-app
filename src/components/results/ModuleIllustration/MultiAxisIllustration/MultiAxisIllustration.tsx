import { useLingui } from "@lingui/react/macro";

import {
  ILLUSTRATION_REVEAL_CLASS_NAME,
  ILLUSTRATION_STEP_MS,
} from "@/constants/illustration";
import { useAutoStep } from "@/utils/motion/useAutoStep";
import { MULTI_AXIS_GROUP } from "./MultiAxisIllustration.constants";
import { MultiAxisIllustrationAxis } from "./MultiAxisIllustrationAxis/MultiAxisIllustrationAxis";

// A group of axes: its main axis, then the group opened, with the narrower
// axes of the same group under the main one. The narrower axes hold their
// place from the start and fade in, so the picture keeps its height and the
// text under it does not move.
export const MultiAxisIllustration = () => {
  const { t } = useLingui();
  const isOpen = useAutoStep(2, ILLUSTRATION_STEP_MS) === 1;
  const [headline, ...narrower] = MULTI_AXIS_GROUP;

  return (
    <div
      role="img"
      aria-label={t`Grupa osi: główna oś, a po otwarciu węższe osie tej samej grupy.`}
      className="flex w-full min-w-0 flex-col gap-3"
    >
      <MultiAxisIllustrationAxis axis={headline} />
      {narrower.map((axis) => (
        <div
          key={axis.id}
          data-state={isOpen ? "open" : "closed"}
          className={`${ILLUSTRATION_REVEAL_CLASS_NAME} ${isOpen ? "opacity-100" : "opacity-0"}`}
        >
          <MultiAxisIllustrationAxis axis={axis} isNarrow />
        </div>
      ))}
    </div>
  );
};

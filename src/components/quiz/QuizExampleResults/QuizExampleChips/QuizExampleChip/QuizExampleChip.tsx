import { useLingui } from "@lingui/react/macro";

import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { FOCUS_CLASS_NAME } from "@/constants/focus";

import type { QuizExampleChipProps } from "./QuizExampleChip.types";

const CHIP_CLASS_NAME = `flex h-14 shrink-0 snap-center items-center gap-3 rounded-full border pr-5 pl-2 text-lg leading-none font-bold transition-colors ${FOCUS_CLASS_NAME}`;
const ACTIVE_CLASS_NAME = "border-gi-primary bg-gi-primary text-white";
const IDLE_CLASS_NAME =
  "border-gi-primary/10 bg-white text-gi-primary hover:bg-gi-ash";

// One example's chip: the avatar of what leads it (40 px), or a disc in its
// colour (32 px) for a quiz without avatars, and its name. Filled while its
// example is shown.
export const QuizExampleChip = ({
  leader,
  number,
  isActive,
  onSelect,
}: QuizExampleChipProps) => {
  const { t } = useLingui();

  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={onSelect}
      className={`${CHIP_CLASS_NAME} ${isActive ? ACTIVE_CLASS_NAME : IDLE_CLASS_NAME}`}
    >
      <OrientationAvatar
        imageUrl={leader?.imageUrl}
        color={leader?.color}
        size={leader?.imageUrl ? "large" : "regular"}
      />
      {leader?.name ?? t`Przykład ${number}`}
    </button>
  );
};

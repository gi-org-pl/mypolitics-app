import { useLingui } from "@lingui/react/macro";

import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";

import {
  ACTIVE_CLASS_NAME,
  CHIP_CLASS_NAME,
  IDLE_CLASS_NAME,
} from "./QuizExampleChip.constants";
import type { QuizExampleChipProps } from "./QuizExampleChip.types";

// One example's chip: the symbol of what leads it - its avatar, or a disc in
// its colour for a quiz without avatars - and its name. On a phone the name
// is read out but not shown, so the chip is the symbol alone. Filled while its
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
        avatar={leader?.avatar}
        color={leader?.color}
        size="example"
      />
      <span className="max-md:sr-only">
        {leader?.name ?? t`Przykład ${number}`}
      </span>
    </button>
  );
};

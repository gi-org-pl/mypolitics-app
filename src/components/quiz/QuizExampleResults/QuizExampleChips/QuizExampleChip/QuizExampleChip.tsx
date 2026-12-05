import { useLingui } from "@lingui/react/macro";

import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import {
  ACTIVE_CLASS_NAME,
  CHIP_CLASS_NAME,
  IDLE_CLASS_NAME,
} from "./QuizExampleChip.constants";
import type { QuizExampleChipProps } from "./QuizExampleChip.types";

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

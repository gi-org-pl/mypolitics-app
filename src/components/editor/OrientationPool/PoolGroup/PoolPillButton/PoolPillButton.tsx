import { useLingui } from "@lingui/react/macro";

import { OrientationPill } from "@/components/shared/OrientationPill/OrientationPill";
import { FOCUS_CLASS_NAME } from "@/constants/focus";

import type { PoolPillButtonProps } from "./PoolPillButton.types";

// An orientation of the pool on a phone, where pills are not dragged: the
// pill is a button that opens the orientation in its form.
export const PoolPillButton = ({
  orientation,
  onOpen,
}: PoolPillButtonProps) => {
  const { t } = useLingui();
  const name = orientation.name ?? "";

  return (
    <button
      type="button"
      aria-label={t`Edytuj orientację: ${name}`}
      onClick={onOpen}
      className={`max-w-full rounded-full ${FOCUS_CLASS_NAME}`}
    >
      <OrientationPill orientation={orientation} variant="readOnly" />
    </button>
  );
};

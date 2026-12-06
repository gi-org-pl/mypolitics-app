import { Badge, Button } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";

import type { DebugBadgeProps } from "./DebugBadge.types";

// The sign that the debug mode is on, pinned to the bottom left corner of the
// window on every page, with the button that turns the mode off. It is small,
// so that it covers as little of the page as it can.
export const DebugBadge = ({ onTurnOff }: DebugBadgeProps) => {
  const { t } = useLingui();

  return (
    <div
      role="status"
      className="fixed bottom-3 left-3 z-50 flex items-center gap-1 rounded-full bg-white py-1 pr-1 pl-2 shadow-md"
    >
      <Badge type="warning" variant="primary" size="small">
        <Trans>Debug</Trans>
      </Badge>
      <Button
        type="ghost"
        variant="primary"
        size="small"
        aria-label={t`Wyłącz tryb debugowania`}
        onClick={onTurnOff}
      >
        <Trans>Wyłącz</Trans>
      </Button>
    </div>
  );
};

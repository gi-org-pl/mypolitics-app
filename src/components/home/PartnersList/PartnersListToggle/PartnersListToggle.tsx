import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import { FOCUS_CLASS_NAME } from "@/constants/focus";

import type { PartnersListToggleProps } from "./PartnersListToggle.types";

// The one button of the wall: "Pokaż wszystkie" with the number of all the
// organisations opens every group, "Zwiń" closes them again. Centred under
// the wall from the tablet up, as wide as the wall on a phone.
export const PartnersListToggle = ({
  total,
  isExpanded,
  controlsIds,
  onToggle,
}: PartnersListToggleProps) => {
  const { t } = useLingui();

  return (
    <Button
      type="outlined"
      variant="primary"
      aria-expanded={isExpanded}
      aria-controls={controlsIds}
      onClick={onToggle}
      className={`h-13 w-full px-6 text-base leading-none font-bold md:w-auto md:self-center ${FOCUS_CLASS_NAME}`}
    >
      {isExpanded ? t`Zwiń` : t`Pokaż wszystkie (${total})`}
    </Button>
  );
};

import { Button } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";

import type { SurveyDebugPanelHeaderProps } from "./SurveyDebugPanelHeader.types";

// The name of the panel and the button that folds it and opens it again.
export const SurveyDebugPanelHeader = ({
  isOpen,
  contentId,
  onToggle,
}: SurveyDebugPanelHeaderProps) => (
  <div className="flex items-center justify-between gap-2">
    <h2 className="font-extrabold text-lg">
      <Trans>Tryb debugowania</Trans>
    </h2>
    <Button
      type="ghost"
      variant="primary"
      size="small"
      aria-expanded={isOpen}
      aria-controls={contentId}
      onClick={onToggle}
    >
      {isOpen ? <Trans>Zwiń</Trans> : <Trans>Rozwiń</Trans>}
    </Button>
  </div>
);

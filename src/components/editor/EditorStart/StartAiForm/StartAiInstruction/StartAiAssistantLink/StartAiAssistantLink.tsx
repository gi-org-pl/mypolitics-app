import { Button } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";

import externalLinkIcon from "@/assets/icons/external-link.svg";
import { TALL_OUTLINED_BUTTON_CLASS_NAME } from "@/constants/button";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { StartAiAssistantLinkProps } from "./StartAiAssistantLink.types";

// The chosen assistant, opened in a new tab so the start page stays where it
// is: an outlined button with the arrow that marks a link out of the app.
export const StartAiAssistantLink = ({
  name,
  url,
}: StartAiAssistantLinkProps) => {
  const { t } = useLingui();

  return (
    <Button
      asChild
      type="outlined"
      variant="primary"
      className={TALL_OUTLINED_BUTTON_CLASS_NAME}
    >
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t`Otwórz ${name} w nowej karcie`}
      >
        <Trans>Otwórz {name}</Trans>
        <span
          aria-hidden="true"
          className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain`}
          style={getIconMaskStyle(externalLinkIcon)}
        />
      </a>
    </Button>
  );
};

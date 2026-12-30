import { Trans } from "@lingui/react/macro";

import { FOOTER_LINK_CLASS_NAME } from "@/constants/layout";

// The room of the stop-motion button before the app knows that something
// moves: as wide as the button that comes, so the links beside it stay where
// they are. A row that shifts while a link is being pressed makes the press
// miss it. The stylesheet picks the words, because it knows the state of
// movement before the first paint.
export const FooterMotionPlace = () => (
  <span
    aria-hidden="true"
    data-testid="footer-motion-place"
    className={`invisible gap-1.5 ${FOOTER_LINK_CLASS_NAME}`}
  >
    <span className="size-3.5" />
    <span className="motion-reduce:hidden">
      <Trans>Zatrzymaj ruch</Trans>
    </span>
    <span className="hidden motion-reduce:inline">
      <Trans>Wznów ruch</Trans>
    </span>
  </span>
);

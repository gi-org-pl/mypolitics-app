import { useLingui } from "@lingui/react/macro";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import type { PartnerLogoProps } from "./PartnerLogo.types";
import { PartnerMark } from "./PartnerMark/PartnerMark";

// One organisation centred in its tile of the wall, grey at rest and in
// colour while the tile is hovered or holds the focus. With a page about us
// the whole tile is a link to it, opened in a new tab.
export const PartnerLogo = ({ partner }: PartnerLogoProps) => {
  const { t } = useLingui();
  const { title: label, www } = partner;

  return www ? (
    <a
      href={www}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t`${label} (otwiera się w nowej karcie)`}
      className={`flex size-full items-center justify-center px-2 ${FOCUS_CLASS_NAME}`}
    >
      <PartnerMark partner={partner} />
    </a>
  ) : (
    <span className="flex size-full items-center justify-center px-2">
      <PartnerMark partner={partner} />
    </span>
  );
};

import { useLingui } from "@lingui/react";
import { useId } from "react";

import { PartnerLogo } from "./PartnerLogo/PartnerLogo";
import { CELL_CLASS_NAME } from "./PartnersSection.constants";
import type { PartnersSectionProps } from "./PartnersSection.types";
import { getWallView } from "./utils/getWallView";

// One group of the wall under its small heading: equal tiles with hairlines,
// three in a row on a phone and six from the tablet up, the first ones of
// each width until the whole wall is opened. Empty cells close the last row,
// so that the lines run to the edge.
export const PartnersSection = ({
  section,
  listId,
  isExpanded,
}: PartnersSectionProps) => {
  const { i18n } = useLingui();
  const headingId = useId();
  const { tiles, phoneFillerCount, desktopFillerCount } = getWallView(
    section.partners,
    section.visibleCount,
    isExpanded,
  );

  return (
    <div className="flex flex-col gap-3">
      <h3
        id={headingId}
        className="text-base leading-5.5 font-bold text-gi-primary"
      >
        {i18n._(section.title)}
      </h3>
      <ul
        id={listId}
        aria-labelledby={headingId}
        className="grid grid-cols-3 border-t border-l border-gi-primary/10 md:grid-cols-6"
      >
        {tiles.map(({ partner, isPhoneHidden, isDesktopHidden }) => (
          <li
            key={partner.title}
            className={`group ${CELL_CLASS_NAME} ${isPhoneHidden ? "max-md:hidden" : ""} ${isDesktopHidden ? "md:hidden" : ""}`}
          >
            <PartnerLogo partner={partner} />
          </li>
        ))}
        {Array.from({ length: phoneFillerCount }, (_, index) => (
          <li
            key={`phone-${index}`}
            aria-hidden="true"
            className={`${CELL_CLASS_NAME} md:hidden`}
          />
        ))}
        {Array.from({ length: desktopFillerCount }, (_, index) => (
          <li
            key={`desktop-${index}`}
            aria-hidden="true"
            className={`${CELL_CLASS_NAME} max-md:hidden`}
          />
        ))}
      </ul>
    </div>
  );
};

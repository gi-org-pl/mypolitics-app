import type { Partner, PartnerVisibleCount } from "../../PartnersList.types";
import { DESKTOP_COLUMNS, PHONE_COLUMNS } from "../PartnersSection.constants";
import { toFillerCount } from "./toFillerCount";

// What a group of the wall shows: every logo while it is open, otherwise the
// first ones of each width - a logo past the phone's count is hidden on a
// phone only, one past the desktop's count is not rendered. With the number
// of empty cells that close the last row on a phone and from the tablet up.
export const getWallView = (
  partners: readonly Partner[],
  visibleCount: PartnerVisibleCount,
  isExpanded: boolean,
) => {
  const phoneCount = isExpanded
    ? partners.length
    : Math.min(partners.length, visibleCount.phone);
  const desktopCount = isExpanded
    ? partners.length
    : Math.min(partners.length, visibleCount.desktop);
  const shownCount = Math.max(phoneCount, desktopCount);

  return {
    tiles: partners.slice(0, shownCount).map((partner, index) => ({
      partner,
      isPhoneHidden: index >= phoneCount,
      isDesktopHidden: index >= desktopCount,
    })),
    phoneFillerCount: toFillerCount(phoneCount, PHONE_COLUMNS),
    desktopFillerCount: toFillerCount(desktopCount, DESKTOP_COLUMNS),
  };
};

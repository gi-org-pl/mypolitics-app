import { getTabPanelIdentity } from "@/utils/dom/getTabPanelIdentity";

import { AvatarPartChoice } from "../AvatarPartChoice/AvatarPartChoice";
import { AvatarSwatchChoice } from "../AvatarSwatchChoice/AvatarSwatchChoice";
import type { AvatarPartsPanelProps } from "./AvatarPartsPanel.types";

// The panel of the chosen tab: a row of thumbnails per part, then a row of
// swatches per colour - the colours always last.
export const AvatarPartsPanel = ({
  tab,
  tabValue,
  config,
  color,
  onChange,
}: AvatarPartsPanelProps) => {
  const { id, labelledBy } = getTabPanelIdentity(tabValue);

  return (
    <div
      role="tabpanel"
      id={id}
      aria-labelledby={labelledBy}
      className="flex w-full flex-col gap-3"
    >
      {tab.parts.map((slot) => (
        <AvatarPartChoice
          key={slot}
          slot={slot}
          config={config}
          color={color}
          onChange={onChange}
        />
      ))}
      {tab.colors.map((slot) => (
        <AvatarSwatchChoice
          key={slot}
          slot={slot}
          config={config}
          isNamed={tab.colors.length > 1}
          onChange={onChange}
        />
      ))}
    </div>
  );
};

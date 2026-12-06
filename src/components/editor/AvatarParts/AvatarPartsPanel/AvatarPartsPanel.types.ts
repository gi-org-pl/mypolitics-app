import type { AvatarConfig } from "@/types/avatar";

import type { AvatarPartTab } from "../AvatarParts.types";

export interface AvatarPartsPanelProps {
  tab: AvatarPartTab; // the chosen tab
  tabValue: string; // its value in the tab list, which names the panel
  config: AvatarConfig;
  color?: string; // the orientation colour
  onChange: (config: AvatarConfig) => void;
}

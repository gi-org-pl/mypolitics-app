import type { MessageDescriptor } from "@lingui/core";

import type { AvatarConfig } from "@/types/avatar";

export interface AvatarPartsProps {
  config: AvatarConfig; // this orientation's avatar
  color?: string; // the orientation colour: the disc of every thumbnail
  onChange: (config: AvatarConfig) => void;
}

// One tab of the part editor for an avatar: the part slots chosen in it,
// then the colour slots offered for what is chosen.
export interface AvatarPartTab {
  id: string;
  label: MessageDescriptor;
  parts: string[];
  colors: string[];
}

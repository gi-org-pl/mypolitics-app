import type { AvatarConfig } from "@/types/avatar";

import type { MatchBand } from "@/utils/results/getMatchBand";

export interface ResultRingProps {
  confidence: number;
  band: MatchBand;
  imageUrl?: string;
  avatar?: AvatarConfig; // drawn in place of the image
  color?: string; // the orientation colour, the disc of the avatar
}

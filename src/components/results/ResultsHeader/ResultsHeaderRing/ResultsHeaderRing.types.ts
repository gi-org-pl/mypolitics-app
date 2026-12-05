import type { AvatarConfig } from "@/types/avatar";

import type { ResultsHeaderBand } from "../ResultsHeader.types";

export interface ResultsHeaderRingProps {
  confidence: number;
  band: ResultsHeaderBand;
  imageUrl?: string;
  avatar?: AvatarConfig; // drawn in place of the image
  color?: string; // the orientation colour, the disc of the avatar
}

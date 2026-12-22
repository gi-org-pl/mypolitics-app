import type { ShortResultsIdentitySize } from "../ShortResultsCard.types";

interface IdentitySize {
  ringZoom: number; // of the ring, whose own size is 65 px
  name: string;
  confidence: string;
}

export const IDENTITY_SIZES: Record<ShortResultsIdentitySize, IdentitySize> = {
  row: {
    ringZoom: 1,
    name: "text-2xl leading-7.5",
    confidence: "text-base leading-6",
  },
  medium: {
    ringZoom: 1.5,
    name: "text-3xl leading-9",
    confidence: "text-lg leading-6",
  },
  large: {
    ringZoom: 2,
    name: "text-4xl leading-11",
    confidence: "text-xl leading-7",
  },
  huge: {
    ringZoom: 3,
    name: "text-5xl leading-14",
    confidence: "text-2xl leading-8",
  },
};

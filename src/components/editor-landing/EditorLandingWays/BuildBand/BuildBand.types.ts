import type { ListedOrientation } from "@/types/orientation";

export interface BuildBandProps {
  slug: string;
  title: string;
  orientations: readonly ListedOrientation[];
  count: number; // how many pieces of the quiz are there
  isByHand: boolean;
  onAdd: () => void;
}

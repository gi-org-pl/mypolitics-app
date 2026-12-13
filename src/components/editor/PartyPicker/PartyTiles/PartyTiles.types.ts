import type { LibraryAsset } from "@/types/asset-library";

export interface PartyTilesProps {
  parties: readonly LibraryAsset[];
  value?: string; // the address of the chosen logo
  usedParties: readonly string[]; // the ids of the logos of the other orientations, faded
  onChoose: (party: LibraryAsset) => void;
}

import type { LibraryAsset } from "@/types/asset-library";

export interface PartyTileProps {
  party: LibraryAsset;
  isChosen: boolean;
  isUsed: boolean; // another orientation has it: the tile is faded and says so
  onChoose: (party: LibraryAsset) => void;
}

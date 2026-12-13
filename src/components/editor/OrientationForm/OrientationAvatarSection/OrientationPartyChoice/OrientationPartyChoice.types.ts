import type { LibraryAsset } from "@/types/asset-library";

export interface OrientationPartyChoiceProps {
  name: string; // the orientation's name: the parties that fit it are suggested
  party: string; // the address of the chosen logo; empty: none chosen yet
  usedParties: readonly string[]; // the ids of the logos of the other orientations, marked
  searchId?: string; // the id of the search field, which the form focuses when no party is chosen
  isMissing?: boolean; // the form was sent with no party chosen
  onChange: (party: LibraryAsset) => void;
}

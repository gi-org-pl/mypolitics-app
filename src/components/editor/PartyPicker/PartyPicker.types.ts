import type { LibraryAsset, LibraryAssetsState } from "@/types/asset-library";

export interface PartyPickerProps {
  name: string; // the orientation's name: the parties that fit it are suggested
  parties: LibraryAssetsState; // the party logos of the asset library, as they are read
  value?: string; // the address of the chosen logo
  usedParties?: readonly string[]; // the ids of the logos of the other orientations, marked
  searchId?: string; // the id of the search field, which a form focuses
  errorText?: string; // what is wrong, under the search field
  onChange: (party: LibraryAsset) => void;
  onRetry: () => void; // reads the parties again after a failure
}

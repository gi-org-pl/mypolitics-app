import type { OrientationType } from "@/types/orientation";

import type { OrientationListEntry } from "../OrientationList.types";

export interface OrientationGroupProps {
  type: OrientationType;
  label?: string; // the quiz's own name of the group. Absent = the name of the type
  entries: OrientationListEntry[]; // the orientations of this type, in the order to list them
  isSearching: boolean; // a search shows every match, with no "show all"
  onPick: (orientationId: string) => void;
}

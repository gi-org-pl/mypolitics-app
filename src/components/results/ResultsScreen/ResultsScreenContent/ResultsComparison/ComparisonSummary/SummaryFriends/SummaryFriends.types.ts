import type { DrawnPerson } from "@/types/comparison";

export interface SummaryFriendsProps {
  friends: DrawnPerson[]; // the friends of a group, in the order they were added
  onRename: (id: string, name: string) => void; // an empty name gives the default one back
  onRemove: (id: string) => void;
}

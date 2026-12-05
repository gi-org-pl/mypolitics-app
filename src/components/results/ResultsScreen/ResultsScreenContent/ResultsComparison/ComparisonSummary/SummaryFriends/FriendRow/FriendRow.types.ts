import type { DrawnPerson } from "@/types/comparison";

export interface FriendRowProps {
  friend: DrawnPerson;
  onRename: (name: string) => void; // an empty name gives the default one back
  onRemove: () => void;
}

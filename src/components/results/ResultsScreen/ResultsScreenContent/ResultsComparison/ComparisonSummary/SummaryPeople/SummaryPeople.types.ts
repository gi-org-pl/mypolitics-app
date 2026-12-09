import type { PersonAvatarSize } from "@/components/results/PersonAvatar/PersonAvatar.types";
import type { DrawnPerson } from "@/types/comparison";

export interface SummaryPeopleProps {
  people: DrawnPerson[]; // the taker first, then the others in the order they were added
  size: SummaryPeopleSize;
  onAdd?: () => void; // absent = no place for one more person
}

// The sizes the people of a summary are drawn at: one other, or a group.
export type SummaryPeopleSize = Extract<PersonAvatarSize, "small" | "regular">;

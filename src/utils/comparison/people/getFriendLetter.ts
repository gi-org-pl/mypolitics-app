import { COMPARISON_LETTERS } from "@/constants/comparison";
import type { ComparedPerson, StoredComparison } from "@/types/comparison";

// The letter of a friend's default name ("Znajomy A"), by their slot. None
// while the comparison has had one friend only: that friend is "Znajomy".
export const getFriendLetter = (
  { isLettered }: Pick<StoredComparison, "isLettered">,
  { slot }: Pick<ComparedPerson, "slot">,
): string | undefined => (isLettered ? COMPARISON_LETTERS[slot] : undefined);

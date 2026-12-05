import { COMPARISON_TINTS } from "@/constants/comparison";
import type { ComparedPerson } from "@/types/comparison";

// The tint a person of a comparison is drawn in, by their slot: renaming them
// or removing someone else does not change it.
export const getPersonTint = ({ slot }: Pick<ComparedPerson, "slot">): string =>
  COMPARISON_TINTS[slot % COMPARISON_TINTS.length];

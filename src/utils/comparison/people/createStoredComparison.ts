import type { ComparisonMode, StoredComparison } from "@/types/comparison";

// A comparison with nobody in it yet.
export const createStoredComparison = (
  mode: ComparisonMode,
): StoredComparison => ({ mode, people: [], isLettered: false });

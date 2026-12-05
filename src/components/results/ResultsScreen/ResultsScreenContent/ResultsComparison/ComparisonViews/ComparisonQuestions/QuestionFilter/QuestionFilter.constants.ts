import { DifferenceFilter } from "@/types/comparison";

// The filters, in the order of the pills: the differences first.
export const FILTER_ORDER: readonly DifferenceFilter[] = [
  DifferenceFilter.Difference,
  DifferenceFilter.Agreement,
  DifferenceFilter.All,
];

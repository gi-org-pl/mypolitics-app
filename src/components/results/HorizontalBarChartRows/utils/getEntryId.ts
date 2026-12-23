import type { RankedEntry } from "@/components/results/RankedRow/RankedRow.types";

export const getEntryId = (entry: RankedEntry): string =>
  entry.orientation?.id ?? "";

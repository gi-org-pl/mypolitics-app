import type { ResultEntry } from "@/types/results";
import { isNumber } from "@/utils/number/isNumber";
import { toSingleLine } from "@/utils/text/toSingleLine";

// An orientation and its value in words: its name, then its percentage.
export const describeEntry = ({ orientation, value }: ResultEntry): string =>
  [
    toSingleLine(orientation.name),
    isNumber(value) ? `${Math.round(value)}%` : "",
  ]
    .filter((part) => part !== "")
    .join(" ");

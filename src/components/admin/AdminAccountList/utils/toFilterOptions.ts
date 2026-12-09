import type { MessageDescriptor } from "@lingui/core";

import type { AdminAccountFilterOption } from "../AdminAccountFilterSelect/AdminAccountFilterSelect.types";

// The options of a filter of the account list: first the one that lets
// every account through, then each value in the order of its words.
export const toFilterOptions = <T extends string>(
  labels: Record<T, MessageDescriptor>,
  every: string,
  translate: (label: MessageDescriptor) => string,
): AdminAccountFilterOption<T>[] => [
  { label: every },
  ...(Object.keys(labels) as T[]).map((value) => ({
    value,
    label: translate(labels[value]),
  })),
];

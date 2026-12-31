import type { ConsentCategories } from "@/types/consent";

import { getConsentCategories } from "./getConsentCategories";

// The same answer for every script: all allowed or all refused.
export const toAllCategories = (isAllowed: boolean): ConsentCategories =>
  Object.fromEntries(
    getConsentCategories().map((category) => [category, isAllowed]),
  ) as ConsentCategories;

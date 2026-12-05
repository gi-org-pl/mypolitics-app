import { CONSENT_OPTIONAL_CATEGORIES } from "@/constants/consent";
import type { ConsentCategories } from "@/types/consent";

// The same answer for every script: all allowed or all refused.
export const toAllCategories = (isAllowed: boolean): ConsentCategories =>
  Object.fromEntries(
    CONSENT_OPTIONAL_CATEGORIES.map((category) => [category, isAllowed]),
  ) as ConsentCategories;

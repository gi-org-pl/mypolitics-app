import {
  DEMOGRAPHICS_FIELD_IDS,
  DEMOGRAPHICS_VALUES,
} from "@/constants/survey";
import type { DemographicsValues } from "@/types/survey";
import { isOneOf } from "@/utils/array/isOneOf";

import { getAgeCode } from "./getAgeCode";

// Only the four fields, and only values of their lists. Anything else leaves
// its field empty, except an exact age stored before the ranges, which becomes
// the code of its range.
export const getValidDemographics = (
  values: Record<string, unknown>,
): DemographicsValues => {
  const validValues: DemographicsValues = {};

  for (const fieldId of DEMOGRAPHICS_FIELD_IDS) {
    const value = fieldId === "age" ? getAgeCode(values.age) : values[fieldId];

    if (isOneOf(DEMOGRAPHICS_VALUES[fieldId], value)) {
      validValues[fieldId] = value;
    }
  }

  return validValues;
};

import {
  DEMOGRAPHICS_AGE_RANGES,
  DEMOGRAPHICS_MAX_AGE,
  DEMOGRAPHICS_MIN_AGE,
} from "@/constants/survey";
import { isOneOf } from "@/utils/array/isOneOf";

const CODES = DEMOGRAPHICS_AGE_RANGES.map(({ code }) => code);

// The code of the age range a stored value stands for: a code is kept, and an
// exact age from before the ranges - 13 to 99, plain digits - is turned into
// the code of its range. Anything else stands for none.
export const getAgeCode = (value: unknown): string | undefined => {
  if (isOneOf(CODES, value)) return value;

  const age = typeof value === "string" ? Number(value) : Number.NaN;

  if (
    String(age) !== value ||
    !Number.isInteger(age) ||
    age < DEMOGRAPHICS_MIN_AGE ||
    age > DEMOGRAPHICS_MAX_AGE
  ) {
    return undefined;
  }

  return DEMOGRAPHICS_AGE_RANGES.find(({ oldest }) => age <= oldest)?.code;
};

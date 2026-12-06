import { CONSENT_OPTIONAL_CATEGORIES } from "@/constants/consent";
import type { ConsentChoice } from "@/types/consent";

// An ISO date and time in UTC, as `toISOString` writes it (the fraction of a
// second may be left out).
const ISO_DATE_TIME = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z$/;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

// Whether a stored value is a choice: a version, the date it was made and a
// yes or no for exactly the app's optional scripts. Anything else - another
// shape, another set of scripts - is not, and the dialog asks again. Written
// by hand rather than with a schema library: every page reads the choice
// before anything else, so this check is part of the script every page
// loads first, and the library would add about 14 KB to it.
export const isConsentChoice = (value: unknown): value is ConsentChoice => {
  if (!isRecord(value) || !isRecord(value.categories)) return false;

  const { version, decidedAt, categories } = value;
  const keys = Object.keys(categories);

  return (
    typeof version === "string" &&
    typeof decidedAt === "string" &&
    ISO_DATE_TIME.test(decidedAt) &&
    !Number.isNaN(Date.parse(decidedAt)) &&
    keys.length === CONSENT_OPTIONAL_CATEGORIES.length &&
    CONSENT_OPTIONAL_CATEGORIES.every(
      (category) => typeof categories[category] === "boolean",
    )
  );
};

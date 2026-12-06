import type { ResultModuleDraftValue } from "@/types/quiz-draft";
import type { ResultModuleValueDefinition } from "@/types/results";
import { getSafeColor } from "@/utils/color/getSafeColor";

// Whether a value of a result module's draft may be written under a key, by
// the key's definition in the results configuration: a text written in each
// language is held as a text per language, a number is whole and within its
// bounds (or the word that switches it off), a choice is one of its choices
// and a colour passes the app's colour check.
export const isValidModuleValue = (
  definition: ResultModuleValueDefinition,
  value: ResultModuleDraftValue,
): boolean => {
  switch (definition.kind) {
    case "localizedText": {
      return (
        typeof value === "object" &&
        Object.values(value).every((text) => typeof text === "string")
      );
    }
    case "text": {
      return typeof value === "string";
    }
    case "number": {
      if (definition.off && value === definition.off.word) return true;

      return (
        typeof value === "number" &&
        Number.isInteger(value) &&
        value >= definition.min &&
        value <= definition.max
      );
    }
    case "choice": {
      return typeof value === "string" && definition.choices.includes(value);
    }
    case "color": {
      return typeof value === "string" && getSafeColor(value) !== undefined;
    }
  }
};

import { ORIENTATION_PALETTE } from "@/constants/color";
import type { ConfigValue, QuizDraftKeyDefinition } from "@/types/quiz-draft";
import { toPublicHttpsAddress } from "@/utils/url/toPublicHttpsAddress";

const COLOR_PATTERN = /^#[\da-f]{6}$/i;
const NOT_BLANK_PATTERN = /\S/;

// Whether a value may be written under a key, by the key's definition.
export const isValidKeyValue = (
  definition: QuizDraftKeyDefinition,
  value: ConfigValue,
): boolean => {
  switch (definition.kind) {
    case "boolean": {
      return typeof value === "boolean";
    }
    case "positiveNumber": {
      return typeof value === "number" && Number.isFinite(value) && value > 0;
    }
    case "choice": {
      return (
        typeof value === "string" &&
        Boolean(definition.options?.includes(value))
      );
    }
    case "color": {
      return typeof value === "number"
        ? Number.isInteger(value) &&
            value >= 1 &&
            value <= ORIENTATION_PALETTE.length
        : typeof value === "string" && COLOR_PATTERN.test(value);
    }
    case "url": {
      return (
        typeof value === "string" && toPublicHttpsAddress(value) !== undefined
      );
    }
    case "assetId": {
      return typeof value === "string" && NOT_BLANK_PATTERN.test(value);
    }
    case "text":
    case "markdown": {
      return (
        typeof value === "string" &&
        (definition.maxLength === undefined ||
          value.length <= definition.maxLength)
      );
    }
  }
};

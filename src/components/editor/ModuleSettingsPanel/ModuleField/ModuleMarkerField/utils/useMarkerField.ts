import { useState } from "react";

import { RESULT_MODULE_VALUE_DEFINITIONS } from "@/constants/results";
import type { ResultModuleDraftValue } from "@/types/quiz-draft";
import { isValidModuleValue } from "@/utils/quiz-draft/keys/isValidModuleValue";
import { readNumberValue } from "@/utils/result-modules/values/readNumberValue";

const WHOLE_NUMBER_PATTERN = /^\d+$/;

const definition = RESULT_MODULE_VALUE_DEFINITIONS.marker;

// What is typed, as a number: not one unless it is all digits.
const toNumber = (text: string) =>
  WHOLE_NUMBER_PATTERN.test(text.trim()) ? Number(text.trim()) : Number.NaN;

// The marker of a module: where it stands on the bars, typed in a box, and a
// switch that turns it off and on. What is typed is written only when the
// key table takes it; until then the box keeps the text and says that it is
// refused. Switching the marker back on writes the place in the box, or the
// default place when the box holds none the key takes.
export const useMarkerField = (
  saved: ResultModuleDraftValue | undefined,
  onChange: (value: number | string) => void,
) => {
  const read = readNumberValue(
    definition,
    typeof saved === "object" ? undefined : saved,
  );
  const [text, setText] = useState(() =>
    String(read === false ? definition.fallback : read),
  );
  const [isRefused, setIsRefused] = useState(false);

  return {
    isOn: read !== false,
    text,
    isRefused,
    min: definition.min,
    max: definition.max,
    onTextChange: (next: string) => {
      const value = toNumber(next);
      const isTaken = isValidModuleValue(definition, value);

      setText(next);
      setIsRefused(!isTaken);

      if (isTaken) onChange(value);
    },
    onSwitch: (isOn: boolean) => {
      if (!isOn) {
        onChange(definition.off.word);

        return;
      }

      const value = toNumber(text);

      if (isValidModuleValue(definition, value)) {
        onChange(value);

        return;
      }

      setText(String(definition.fallback));
      setIsRefused(false);
      onChange(definition.fallback);
    },
  };
};

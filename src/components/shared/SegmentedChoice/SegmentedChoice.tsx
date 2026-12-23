import { RadioGroup, RadioGroupItem } from "@gi-org-pl/athena";

import {
  DISABLED_TRACK_CLASS_NAME,
  SEGMENT_CLASS_NAME,
  SEGMENT_LOOK_CLASS_NAMES,
  SEGMENTED_TRACK_CLASS_NAME,
} from "./SegmentedChoice.constants";
import type { SegmentedChoiceProps } from "./SegmentedChoice.types";

// One of a few values, drawn as segments of a grey track with the chosen one
// filled - or, in the raised look, lifted in white. It is Athena's radio
// group - one radio per segment, arrows to move between them - with each
// radio hidden inside its segment, which is its label. Nothing is chosen
// when the value is none of the options; a disabled choice shows its value
// and takes no other. So does a busy one, but its radios are not disabled:
// the browser would take the focus from the one just chosen.
export const SegmentedChoice = ({
  labelledBy,
  options,
  value,
  onChange,
  isDisabled = false,
  isBusy = false,
  look = "filled",
}: SegmentedChoiceProps) => (
  <RadioGroup
    orientation="horizontal"
    aria-labelledby={labelledBy}
    value={value ?? ""}
    onValueChange={isBusy ? undefined : onChange}
    disabled={isDisabled}
    aria-disabled={isBusy || undefined}
    className={`${SEGMENTED_TRACK_CLASS_NAME} ${isDisabled || isBusy ? DISABLED_TRACK_CLASS_NAME : ""}`}
  >
    {options.map((option) => (
      <label
        key={option.id}
        className={`${SEGMENT_CLASS_NAME} ${option.id === value ? SEGMENT_LOOK_CLASS_NAMES[look].chosen : SEGMENT_LOOK_CLASS_NAMES[look].other}`}
      >
        <RadioGroupItem value={option.id} className="sr-only" />
        {option.label}
      </label>
    ))}
  </RadioGroup>
);

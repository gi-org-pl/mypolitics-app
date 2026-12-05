import { RadioGroup, RadioGroupItem } from "@gi-org-pl/athena";

import {
  CHOSEN_SEGMENT_CLASS_NAME,
  OTHER_SEGMENT_CLASS_NAME,
  SEGMENT_CLASS_NAME,
  SEGMENTED_TRACK_CLASS_NAME,
} from "./SegmentedChoice.constants";
import type { SegmentedChoiceProps } from "./SegmentedChoice.types";

// One of a few values, drawn as segments of a grey track with the chosen one
// filled. It is Athena's radio group - one radio per segment, arrows to move
// between them - with each radio hidden inside its segment, which is its
// label. Nothing is chosen when the value is none of the options.
export const SegmentedChoice = ({
  labelledBy,
  options,
  value,
  onChange,
}: SegmentedChoiceProps) => (
  <RadioGroup
    orientation="horizontal"
    aria-labelledby={labelledBy}
    value={value ?? ""}
    onValueChange={onChange}
    className={SEGMENTED_TRACK_CLASS_NAME}
  >
    {options.map((option) => (
      <label
        key={option.id}
        className={`${SEGMENT_CLASS_NAME} ${option.id === value ? CHOSEN_SEGMENT_CLASS_NAME : OTHER_SEGMENT_CLASS_NAME}`}
      >
        <RadioGroupItem value={option.id} className="sr-only" />
        {option.label}
      </label>
    ))}
  </RadioGroup>
);

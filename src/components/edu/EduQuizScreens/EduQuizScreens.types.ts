import type { MessageDescriptor } from "@lingui/core";

// One axis of the result phone: the names and values of its two ends.
export interface EduQuizScreensAxis {
  start: MessageDescriptor;
  startValue: number;
  end: MessageDescriptor;
  endValue: number;
}

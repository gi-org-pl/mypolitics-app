import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

// A flag of the build, on and off.
export const FLAG_LABELS: Record<"on" | "off", MessageDescriptor> = {
  on: msg`tak`,
  off: msg`nie`,
};

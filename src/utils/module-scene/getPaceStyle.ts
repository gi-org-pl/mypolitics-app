import type { CSSProperties } from "react";

import { VALUE_DURATION_PROPERTY } from "@/constants/motion";

// The pace at which everything inside an element moves to a new value.
export const getPaceStyle = (durationMs: number): CSSProperties =>
  ({ [VALUE_DURATION_PROPERTY]: `${durationMs}ms` }) as CSSProperties;

import type { ComponentType } from "react";

import type { DrawnModuleType } from "@/types/results";

export interface ModuleIllustrationProps {
  type: DrawnModuleType;
}

// The illustration of a module type, and the frame it is drawn in when it
// should not take the whole width of the panel.
export interface ModuleIllustrationEntry {
  Illustration: ComponentType;
  frameClassName?: string;
}

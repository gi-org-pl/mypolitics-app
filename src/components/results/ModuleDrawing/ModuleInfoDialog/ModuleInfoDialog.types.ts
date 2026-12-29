import type { ComponentType } from "react";

import type { DrawnModuleType, ResolvedModule } from "@/types/results";

import type { ResolvedModuleOf } from "../ModuleDrawing.types";

export interface ModuleInfoDialogProps {
  module: ResolvedModule; // the person's own module: its scene is played with it
  isOpen: boolean;
  onClose: () => void;
}

// The scene of each module type that has one: a component that takes the
// module and nothing else.
export type ModuleScenes = {
  [Type in DrawnModuleType]?: ComponentType<{ module: ResolvedModuleOf<Type> }>;
};

import { type ComponentType, useCallback, useState } from "react";

import type { DrawnModuleType, ResolvedModule } from "@/types/results";

import { MODULE_SCENES } from "../ModuleInfoDialog.constants";

// The scene of a module type, unless it has none or its script could not be
// loaded. The map pairs every type with a scene that takes a module of that
// type, which a lookup by a variable type cannot show to the compiler.
export const useModuleScene = (type: DrawnModuleType) => {
  const [hasFailed, setHasFailed] = useState(false);
  const markFailed = useCallback(() => setHasFailed(true), []);
  const Scene = MODULE_SCENES[type] as
    | ComponentType<{ module: ResolvedModule }>
    | undefined;

  return { Scene: hasFailed ? undefined : Scene, markFailed };
};

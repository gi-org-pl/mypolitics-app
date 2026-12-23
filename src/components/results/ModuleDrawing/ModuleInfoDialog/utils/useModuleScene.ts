import { type ComponentType, useCallback, useState } from "react";

import type { ResolvedModule } from "@/types/results";

import { MODULE_SCENES } from "../ModuleInfoDialog.constants";
import { canPlayModule } from "./canPlayModule";

// The scene of a module, unless its type has none, the module has no values
// to play with, or the script of the scene could not be loaded. The map pairs
// every type with a scene that takes a module of that type, which a lookup by
// a variable type cannot show to the compiler.
export const useModuleScene = (module: ResolvedModule) => {
  const [hasFailed, setHasFailed] = useState(false);
  const markFailed = useCallback(() => setHasFailed(true), []);
  const Scene = MODULE_SCENES[module.type] as
    | ComponentType<{ module: ResolvedModule }>
    | undefined;

  const isPlayed = !hasFailed && canPlayModule(module);

  return { Scene: isPlayed ? Scene : undefined, markFailed };
};

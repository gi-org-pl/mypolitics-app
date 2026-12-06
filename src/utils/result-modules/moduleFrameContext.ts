import { createContext } from "react";

import type { ModuleFrame } from "@/types/results";

// The editor's frame of the module card drawn inside it; none on the result
// screen.
export const ModuleFrameContext = createContext<ModuleFrame | null>(null);

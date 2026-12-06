import { useCallback, useState } from "react";

import type { ModuleInfo } from "../ModuleDrawing.types";

// The explanation of a module: open or closed, and how to open and close it.
// Every module has one, since every module type is explained in the glossary
// (#546), so every card shows the info action.
export const useModuleInfo = (): ModuleInfo => {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  // Athena's Modal re-runs its focus handling whenever onClose changes, so the
  // function it gets has to stay the same between renders.
  const close = useCallback(() => setIsOpen(false), []);

  return { isOpen, open, close };
};

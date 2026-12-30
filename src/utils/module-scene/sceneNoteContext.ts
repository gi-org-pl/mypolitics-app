import { createContext } from "react";

// The words of the quiz's author about the module a dialog explains, which
// the scene in it draws in their place. Undefined = the author wrote none.
export const SceneNoteContext = createContext<string | undefined>(undefined);

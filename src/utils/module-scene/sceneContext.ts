import { createContext } from "react";

// What a scene shares with the dialog around it: the one value a person can
// change in it, kept by the dialog so that its footer can offer the way back,
// and the words of the quiz's author, drawn by the scene's stage.
export interface Scene {
  value: unknown; // undefined = nothing was changed yet
  change: (value: unknown) => void;
  note?: string;
}

export const SceneContext = createContext<Scene | null>(null);

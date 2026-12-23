import { useCallback, useState } from "react";

interface SceneState {
  isOpen: boolean;
  value: unknown; // undefined = nothing was changed yet
}

// The one value a person can change in the scene of a dialog. Every opening
// starts with nothing changed, and what was changed stays while the dialog
// fades out.
export const useSceneState = (isOpen: boolean) => {
  const [state, setState] = useState<SceneState>({ isOpen, value: undefined });

  if (state.isOpen !== isOpen) {
    setState({ isOpen, value: isOpen ? undefined : state.value });
  }

  const change = useCallback(
    (value: unknown) => setState((current) => ({ ...current, value })),
    [],
  );

  return { value: state.value, change };
};

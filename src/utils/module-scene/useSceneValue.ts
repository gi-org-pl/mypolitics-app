import { useContext } from "react";

import { SceneContext } from "./sceneContext";

// The value a person can change in a scene, kept by the dialog around it:
// `untouched` until the first change, and again after the way back. The scene
// is not mounted anew for that, so everything drawn from the value moves back
// to its place.
export const useSceneValue = <Value>(
  untouched: Value,
): readonly [value: Value, change: (value: Value) => void] => {
  const scene = useContext(SceneContext);

  return [
    scene?.value === undefined ? untouched : (scene.value as Value),
    (value) => scene?.change(value),
  ];
};

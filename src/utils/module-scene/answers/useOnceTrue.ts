import { useState } from "react";

// True from the first time the condition holds, and from then on: for what a
// scene plays once, however many times its points are thrown again. With
// another key it waits for the condition again.
export const useOnceTrue = (condition: boolean, key = ""): boolean => {
  const [trueKey, setTrueKey] = useState(condition ? key : undefined);

  if (condition && trueKey !== key) setTrueKey(key);

  return condition || trueKey === key;
};

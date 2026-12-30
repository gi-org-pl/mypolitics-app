import { useState } from "react";

// True from the first time the condition holds, and from then on: for what a
// scene plays once, however many times its points are thrown again.
export const useOnceTrue = (condition: boolean): boolean => {
  const [wasTrue, setWasTrue] = useState(condition);

  if (condition && !wasTrue) setWasTrue(true);

  return condition || wasTrue;
};

import { useState } from "react";

import { FIRST_PICTURE_MS } from "@/constants/how-it-works";
import { useInViewOnce } from "@/utils/dom/useInViewOnce";
import { useAutoStep } from "@/utils/motion/useAutoStep";

// One of two pictures of a scene: the first one, which gives way to the
// second by itself once the scene has been on screen for a moment, until the
// reader picks one. The ref goes on the picture. Where nothing may move the
// second one shows at once.
export const useStagedChoice = <Value extends string | readonly string[]>(
  first: Value,
  second: Value,
) => {
  const [ref, isSeen] = useInViewOnce<HTMLDivElement>();
  const step = useAutoStep(2, FIRST_PICTURE_MS, !isSeen);
  const [picked, setPicked] = useState<Value>();

  return {
    ref,
    value: picked ?? (step === 0 ? first : second),
    pick: setPicked,
  };
};

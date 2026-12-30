import { useEffect, useMemo, useState } from "react";

import type { QuizDraft } from "@/types/quiz-draft";
import { useIsMotionReduced } from "@/utils/motion/useIsMotionReduced";

import { BUILD_PIECES, BUILD_STEP_MS } from "../EditorLandingWays.constants";
import type { BuildWay } from "../EditorLandingWays.types";
import { toBuildDraft } from "./toBuildDraft";

const TOTAL = BUILD_PIECES.length;

// The quiz of the section while it is being made: which way, how many of its
// pieces are there, whether it was sent, and the draft itself. A pasted
// reply adds the pieces one after another, and all that are left at once when
// nothing may move. Changing the way starts again.
export const useQuizBuild = (source: QuizDraft) => {
  const initial = useMemo(() => toBuildDraft(source), [source]);
  const [draft, setDraft] = useState(initial);
  const [way, setWay] = useState<BuildWay>("ai");
  const [count, setCount] = useState(0);
  const [isFilling, setIsFilling] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const isStill = useIsMotionReduced();

  useEffect(() => {
    if (!isFilling || count >= TOTAL) return;

    const timer = isStill
      ? setTimeout(() => setCount(TOTAL))
      : setTimeout(() => setCount(count + 1), BUILD_STEP_MS);

    return () => clearTimeout(timer);
  }, [isFilling, isStill, count]);

  return {
    draft,
    way,
    count,
    missing: TOTAL - count,
    isSent,
    isStill,
    pick: (next: BuildWay) => {
      setWay(next);
      setCount(0);
      setIsFilling(false);
      setIsSent(false);
      setDraft(initial);
    },
    paste: () => {
      setCount(isStill ? TOTAL : 1);
      setIsFilling(true);
    },
    add: () => setCount(Math.min(count + 1, TOTAL)),
    send: () => setIsSent(true),
    change: setDraft,
  };
};

import { useCallback, useRef, useState } from "react";

import type {
  MyQuizBusy,
  MyQuizFailure,
  MyQuizTaskKind,
} from "@/types/my-quizzes";

// One task at a time on the author's quizzes - a copy, a duplicate, a status
// change: while it runs its quiz says so and further presses wait; a task
// that does not work (answers false or throws) leaves a failure on its quiz
// with the way to run it again. A new task clears the last failure.
export const useMyQuizTask = () => {
  const [busy, setBusy] = useState<MyQuizBusy>();
  const [failure, setFailure] = useState<MyQuizFailure>();
  const isRunning = useRef(false);

  const run = useCallback(
    async (
      quizKey: string,
      kind: MyQuizTaskKind,
      task: () => Promise<boolean>,
    ): Promise<void> => {
      if (isRunning.current) return;

      isRunning.current = true;
      setBusy({ quizKey, kind });
      setFailure(undefined);
      const isDone = await task().catch(() => false);

      isRunning.current = false;
      setBusy(undefined);
      if (!isDone) {
        setFailure({ quizKey, kind, retry: () => run(quizKey, kind, task) });
      }
    },
    [],
  );
  const dismiss = useCallback(() => setFailure(undefined), []);

  return { busy, failure, run, dismiss };
};

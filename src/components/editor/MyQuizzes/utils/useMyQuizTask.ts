import { useCallback, useRef, useState } from "react";

import type {
  MyQuizBusy,
  MyQuizFailure,
  MyQuizTaskKind,
  MyQuizTaskOutcome,
} from "@/types/my-quizzes";
import { reportMyQuizTask } from "@/utils/my-quizzes/reportMyQuizTask";

// One task at a time on the author's quizzes - a copy, a duplicate, a status
// change: while it runs its quiz says so and further presses wait; a task
// that does not work (answers false or throws) leaves a failure on its quiz
// with the way to run it again, and the reason when the task gives one. A
// new task clears the last failure.
export const useMyQuizTask = () => {
  const [busy, setBusy] = useState<MyQuizBusy>();
  const [failure, setFailure] = useState<MyQuizFailure>();
  const isRunning = useRef(false);

  const run = useCallback(
    async (
      quizKey: string,
      kind: MyQuizTaskKind,
      task: () => Promise<MyQuizTaskOutcome>,
    ): Promise<void> => {
      if (isRunning.current) return;

      isRunning.current = true;
      setBusy({ quizKey, kind });
      setFailure(undefined);
      const outcome = await task().catch(() => false as const);

      isRunning.current = false;
      setBusy(undefined);
      reportMyQuizTask(kind, outcome);
      if (outcome !== true) {
        setFailure({
          quizKey,
          kind,
          ...(outcome === false ? {} : { reason: outcome }),
          retry: () => run(quizKey, kind, task),
        });
      }
    },
    [],
  );
  const dismiss = useCallback(() => setFailure(undefined), []);

  return { busy, failure, run, dismiss };
};

import { useCallback, useEffect, useRef, useState } from "react";

import type {
  MyQuiz,
  MyQuizFailure,
  MyQuizTaskOutcome,
  MyQuizzesSendProgress,
  MyQuizzesSendStop,
} from "@/types/my-quizzes";
import { getMyQuizKey } from "@/utils/my-quizzes/getMyQuizKey";
import { reportMyQuizTask } from "@/utils/my-quizzes/reportMyQuizTask";

import { type SendMyQuizContext, sendMyQuiz } from "./sendMyQuiz";

interface BulkSendOptions extends SendMyQuizContext {
  onStale: () => void; // reads the list again
}

export interface BulkSendResult {
  sentKeys: string[];
  stop?: MyQuizzesSendStop; // the quizzes after it were not tried
}

const isStop = (outcome: MyQuizTaskOutcome): outcome is MyQuizzesSendStop =>
  outcome === "signed-out" || outcome === "unreachable";

// Sends the author's quizzes for review one after another. A quiz that is
// refused keeps its reason with the way to try it again, and the next ones
// still go; without a session or an answer from the API the batch stops,
// because no quiz after it could go through. One batch runs at a time, and
// leaving the list ends it after the quiz on its way, so coming back never
// finds a quiz that is about to be sent a second time.
export const useBulkSend = ({
  operations,
  record,
  onStale,
}: BulkSendOptions) => {
  const [progress, setProgress] = useState<MyQuizzesSendProgress>();
  const [failures, setFailures] = useState<MyQuizFailure[]>([]);
  const isRunning = useRef(false);
  const isOnList = useRef(true);

  useEffect(() => {
    isOnList.current = true;

    return () => {
      isOnList.current = false;
    };
  }, []);

  const send = useCallback(
    async (quizzes: MyQuiz[]): Promise<BulkSendResult | undefined> => {
      if (isRunning.current) return undefined;

      isRunning.current = true;

      const keys = quizzes.map(getMyQuizKey);
      const sentKeys: string[] = [];
      let stop: MyQuizzesSendStop | undefined;
      let isListStale = false;

      setFailures((shown) =>
        shown.filter(({ quizKey }) => !keys.includes(quizKey)),
      );

      for (const [index, quiz] of quizzes.entries()) {
        if (stop || !isOnList.current) break;

        const quizKey = keys[index];

        setProgress({ quizKey, position: index + 1, total: quizzes.length });

        const { outcome, isStale } = await sendMyQuiz(quiz, {
          operations,
          record,
        });

        reportMyQuizTask("send", outcome);
        isListStale ||= isStale;
        if (isStop(outcome)) stop = outcome;
        if (outcome === true) sentKeys.push(quizKey);
        else
          setFailures((shown) => [
            ...shown,
            {
              quizKey,
              kind: "send",
              ...(outcome !== false && { reason: outcome }),
              retry: async () => {
                const retried = await send([quiz]);

                if (retried?.stop === "signed-out") onStale();
              },
            },
          ]);
      }

      isRunning.current = false;
      setProgress(undefined);
      // Without a session the list would lose the quizzes of the account the
      // author has chosen, so it is left as it is until they are done here.
      if (isListStale && !stop && isOnList.current) onStale();

      return { sentKeys, ...(stop && { stop }) };
    },
    [operations, record, onStale],
  );
  const dismiss = useCallback(
    (quizKey: string) =>
      setFailures((shown) =>
        shown.filter((failure) => failure.quizKey !== quizKey),
      ),
    [],
  );

  return { progress, failures, send, dismiss };
};

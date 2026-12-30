import { useRef, useState } from "react";

import {
  MY_QUIZ_SENDABLE_STATUSES,
  MY_QUIZZES_SEND_MIN_COUNT,
} from "@/constants/my-quizzes";
import type {
  MyQuiz,
  MyQuizChoice,
  MyQuizDraftCheck,
  MyQuizOperations,
  MyQuizzesSendStop,
} from "@/types/my-quizzes";
import { useLeaveGuard } from "@/utils/dom/useLeaveGuard";
import { getMyQuizKey } from "@/utils/my-quizzes/getMyQuizKey";
import { sortMyQuizzes } from "@/utils/my-quizzes/sortMyQuizzes";

import { canChooseToSend } from "./canChooseToSend";
import type { SendMyQuizContext } from "./sendMyQuiz";
import { useBulkSend } from "./useBulkSend";
import { useSendChoice } from "./useSendChoice";

interface SendModeOptions extends SendMyQuizContext {
  quizzes: MyQuiz[];
  operations: SendMyQuizContext["operations"] &
    Pick<MyQuizOperations, "checkDraft">;
  onStale: () => void; // reads the list again
  onSent: () => void; // the batch has ended and the whole list is back
}

interface SendModeList {
  keys: string[]; // the quizzes that could be sent when it opened, in order
  checks: Record<string, MyQuizDraftCheck>;
}

const NOTHING: SendModeList = { keys: [], checks: {} };

const isSendable = ({ status }: MyQuiz) =>
  MY_QUIZ_SENDABLE_STATUSES.includes(status);

// The author's list while they choose several quizzes and send them. It opens
// with what each draft of this browser lacks already known, and keeps its
// quizzes in place until it closes, also the ones just sent. After the batch
// the whole list comes back, with the reasons of the quizzes that were
// refused; a batch that stopped keeps the choice open, the rest still ticked.
export const useSendMode = ({
  quizzes,
  operations,
  record,
  onStale,
  onSent,
}: SendModeOptions) => {
  const bulk = useBulkSend({ operations, record, onStale });
  const [list, setList] = useState<SendModeList>();
  const [isOpening, setIsOpening] = useState(false);
  const isOpeningRef = useRef(false);
  const [stop, setStop] = useState<MyQuizzesSendStop>();
  const [isStopShown, setIsStopShown] = useState(false);
  const [dialog, setDialog] = useState({ isOpen: false, count: 0 });
  const [sent, setSent] = useState<{ count: number; total: number }>();
  const { keys, checks } = list ?? NOTHING;
  const shown = keys.flatMap(
    (key) => quizzes.find((quiz) => getMyQuizKey(quiz) === key) ?? [],
  );
  const choice = useSendChoice(shown, checks);
  const isSending = bulk.progress !== undefined;

  useLeaveGuard(isSending);

  const open = async () => {
    if (isOpeningRef.current) return;

    isOpeningRef.current = true;
    setIsOpening(true);

    const sendable = sortMyQuizzes(quizzes.filter(isSendable), "status");
    const found: Record<string, MyQuizDraftCheck> = {};

    for (const quiz of sendable) {
      const check =
        quiz.source === "device"
          ? await operations.checkDraft(quiz.id)
          : undefined;

      if (check) found[getMyQuizKey(quiz)] = check;
    }

    choice.clear();
    setSent(undefined);
    setList({ keys: sendable.map(getMyQuizKey), checks: found });
    isOpeningRef.current = false;
    setIsOpening(false);
  };

  const close = () => {
    setList(undefined);
    setStop(undefined);
    // A batch that stopped has left the list as it was before it.
    if (stop) onStale();
  };

  const closeDialog = () =>
    setDialog((current) => ({ ...current, isOpen: false }));

  const confirm = async () => {
    const { chosen } = choice;

    closeDialog();
    setIsStopShown(false);

    const result = await bulk.send(chosen);

    if (!result) return;

    setSent({ count: result.sentKeys.length, total: chosen.length });
    choice.untick(result.sentKeys);
    setStop(result.stop);
    setIsStopShown(result.stop !== undefined);

    if (result.stop) return;

    setList(undefined);
    onSent();
  };

  const getChoice = (quiz: MyQuiz): MyQuizChoice => {
    const key = getMyQuizKey(quiz);

    return {
      canChoose: canChooseToSend(quiz, checks[key]),
      isChosen: choice.chosen.includes(quiz),
      isSending: bulk.progress?.quizKey === key,
      isLocked: isSending,
      check: checks[key],
      onToggle: () => {
        setSent(undefined);
        choice.toggle(key);
      },
    };
  };

  return {
    // One quiz alone is sent from its own menu, or from the editor.
    isOffered: quizzes.filter(isSendable).length >= MY_QUIZZES_SEND_MIN_COUNT,
    isOpen: list !== undefined,
    isOpening,
    open,
    close,
    quizzes: shown,
    getChoice,
    chosenCount: choice.chosen.length,
    total: choice.total,
    isAllChosen: choice.hasAll ? choice.isAllChosen : undefined,
    toggleAll: () => {
      setSent(undefined);
      choice.toggleAll();
    },
    dialog: {
      ...dialog,
      open: () => setDialog({ isOpen: true, count: choice.chosen.length }),
      close: closeDialog,
    },
    confirm,
    progress: bulk.progress,
    sent,
    stop: isStopShown ? stop : undefined,
    dismissStop: () => setIsStopShown(false),
    // A quiz sent since - from its menu, or in another tab - has no failure
    // any more; the reason the batch stopped for is said once, for the batch.
    failures: bulk.failures
      .filter(
        ({ quizKey, reason }) =>
          (!stop || reason !== stop) &&
          quizzes.some(
            (quiz) => getMyQuizKey(quiz) === quizKey && isSendable(quiz),
          ),
      )
      .map((failure) => ({
        ...failure,
        retry: () => {
          setSent(undefined);

          return failure.retry();
        },
      })),
    dismissFailure: bulk.dismiss,
  };
};

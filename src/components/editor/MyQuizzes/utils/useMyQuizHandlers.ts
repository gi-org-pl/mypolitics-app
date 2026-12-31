import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router";

import { PATHS } from "@/constants/paths";
import type {
  MyQuiz,
  MyQuizHandlers,
  MyQuizKeptCopy,
  MyQuizOperations,
  MyQuizTaskOutcome,
  OwnerQuizMove,
} from "@/types/my-quizzes";
import { sendPosthogEvent } from "@/utils/analytics/sendPosthogEvent";
import { useDeleteConfirmation } from "@/utils/editor/useDeleteConfirmation";
import { getMyQuizKey } from "@/utils/my-quizzes/getMyQuizKey";

import { toStatusChangeOutcome } from "./toStatusChangeOutcome";
import { useMyQuizTask } from "./useMyQuizTask";
import { useStatusOverrides } from "./useStatusOverrides";

interface MyQuizHandlersOptions {
  quizzes: MyQuiz[];
  copyToDevice: (quizId: string) => Promise<string | undefined>;
  startNewVersion: (quizId: string) => Promise<string | undefined>;
  operations: MyQuizOperations;
  onStale: (deletedId?: string) => void; // reads the list again, without a quiz just deleted from the account
}

// What the "more" menu and the main actions of the author's quizzes do. A
// quiz of the account is copied into this browser and opened in the editor -
// or, when this browser already has its copy, the copy opens; a copy that
// finishes after the author has left the list stays saved and opens nothing,
// so nobody is pulled back into the editor. A published quiz of the account
// is edited as a new version: the API starts it, this browser keeps it as a
// draft and the editor opens it, the same way; one listed as the draft it
// was made from is that quiz of the account, and its draft stays as it is.
// A duplicate, a file, a deletion and a draft taken back from review show on
// the list through the store. Sending or taking back a quiz of the account changes
// its card in place; when the API says its status had already changed, or
// that the session has ended, the list is read again. Deleting asks first; a
// draft of the account is deleted on the API, a draft of this browser with
// its copy there.
export const useMyQuizHandlers = ({
  quizzes,
  copyToDevice,
  startNewVersion,
  operations,
  onStale,
}: MyQuizHandlersOptions) => {
  const navigate = useNavigate();
  const isOnList = useRef(true);
  const { busy, failure, run, dismiss } = useMyQuizTask();
  const [keptCopy, setKeptCopy] = useState<MyQuizKeptCopy>();
  const statuses = useStatusOverrides(quizzes);
  const deletion = useDeleteConfirmation((quizKey) => {
    const quiz = statuses.quizzes.find(
      (entry) => getMyQuizKey(entry) === quizKey,
    );

    if (!quiz) return;

    run(quizKey, "delete", () =>
      quiz.source === "device"
        ? deleteFromDevice(quiz)
        : deleteFromAccount(quiz.id),
    );
  });
  const { record } = statuses;

  // The account keeps a copy of a signed-in author's draft, listed only once
  // the draft is gone. Deleting the draft deletes the copy too, so the list
  // is read again: the one read before would show the copy as a quiz. A copy
  // the account kept is listed from then on as a quiz of the account, and the
  // author is told why.
  async function deleteFromDevice(quiz: MyQuiz): Promise<MyQuizTaskOutcome> {
    const removed = await operations.remove(quiz.id);

    if (removed === false || removed === "unreachable") return removed;

    onStale();
    setKeptCopy(
      removed === true ? undefined : { quiz, reason: removed.keptCopy },
    );

    return true;
  }

  // A draft of the account is deleted on the API, and the list is read
  // again; a quiz the API no longer has counts as deleted. When the API
  // refuses because the quiz got answers or changed meanwhile, or the
  // session ended, the list is read again too, to show it as it is now.
  async function deleteFromAccount(quizId: string): Promise<MyQuizTaskOutcome> {
    const removed = await operations.deleteQuiz(quizId);
    const isGone = removed.ok || removed.error === "not-found";

    if (isGone) {
      onStale(quizId);
      return true;
    }
    if (removed.error === "conflict" || removed.error === "signed-out")
      onStale();

    return removed.error === "conflict" ||
      removed.error === "forbidden" ||
      removed.error === "unreachable"
      ? removed.error
      : false;
  }
  const { ask } = deletion;

  useEffect(() => {
    isOnList.current = true;

    return () => {
      isOnList.current = false;
    };
  }, []);

  const handlers = useMemo((): MyQuizHandlers => {
    const isOnDevice = (quizId: string) =>
      quizzes.some(({ source, id }) => source === "device" && id === quizId);
    const changeStatus = async (
      quiz: MyQuiz,
      status: OwnerQuizMove,
    ): Promise<MyQuizTaskOutcome> => {
      const changed = await operations.changeStatus(quiz.id, status);

      const { outcome, isStale } = toStatusChangeOutcome(changed);

      if (changed.ok) record(quiz.id, changed);
      if (isStale) onStale();

      return outcome;
    };
    const runOn = (
      quiz: Pick<MyQuiz, "source" | "id">,
      kind: Parameters<typeof run>[1],
      task: () => Promise<MyQuizTaskOutcome>,
    ) => run(getMyQuizKey(quiz), kind, task);

    return {
      onCopy: (quizId) =>
        runOn({ source: "account", id: quizId }, "copy", async () => {
          const isThere = isOnDevice(quizId);
          const draftId = isThere ? quizId : await copyToDevice(quizId);

          if (draftId === undefined) return false;

          if (!isThere)
            sendPosthogEvent("editor_draft_created", { way: "account-copy" });

          if (isOnList.current) navigate(PATHS.editorDraft(draftId));
          return true;
        }),
      onNewVersion: (quiz) =>
        runOn(quiz, "new-version", async () => {
          const draftId = await startNewVersion(quiz.publishedId ?? quiz.id);

          if (draftId === undefined) return false;

          onStale();
          if (isOnList.current) navigate(PATHS.editorDraft(draftId));
          return true;
        }),
      onDuplicate: (quizId) =>
        runOn({ source: "device", id: quizId }, "duplicate", () =>
          operations.duplicate(quizId),
        ),
      onExport: (quizId) =>
        runOn({ source: "device", id: quizId }, "export", () =>
          operations.exportFile(quizId),
        ),
      onDelete: (quiz) => ask(getMyQuizKey(quiz)),
      onSend: (quiz) =>
        runOn(quiz, "send", () => changeStatus(quiz, "READY_FOR_REVIEW")),
      onWithdraw: (quiz) =>
        runOn(quiz, "withdraw", () =>
          quiz.source === "device"
            ? operations.withdrawDraft(quiz.id)
            : changeStatus(quiz, "DRAFT"),
        ),
    };
  }, [
    quizzes,
    run,
    record,
    ask,
    copyToDevice,
    startNewVersion,
    operations,
    onStale,
    navigate,
  ]);

  return {
    quizzes: statuses.quizzes,
    record,
    handlers,
    busy,
    failure,
    dismissFailure: dismiss,
    keptCopy,
    dismissKeptCopy: () => setKeptCopy(undefined),
    deleting: statuses.quizzes.find(
      (quiz) => getMyQuizKey(quiz) === deletion.pending,
    ),
    confirmDelete: deletion.confirm,
    cancelDelete: deletion.cancel,
  };
};

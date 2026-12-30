import type { I18n } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import copyIcon from "@/assets/icons/copy.svg";
import downloadIcon from "@/assets/icons/download.svg";
import linkIcon from "@/assets/icons/link.svg";
import pencilIcon from "@/assets/icons/pencil.svg";
import playIcon from "@/assets/icons/play.svg";
import sendIcon from "@/assets/icons/send.svg";
import trashIcon from "@/assets/icons/trash.svg";
import undoIcon from "@/assets/icons/undo.svg";
import type { ActionMenuItem } from "@/components/shared/ActionMenu/ActionMenu.types";
import { PATHS } from "@/constants/paths";
import type { MyQuiz, MyQuizHandlers } from "@/types/my-quizzes";

// What the "more" menu of a quiz offers besides its main action, by where
// the quiz is kept and its status. A draft of this browser can be tried,
// duplicated, saved as a file and deleted; while it waits for review it can
// be taken back instead of deleted. A quiz of the account can be sent for
// review or taken back - the only status changes the API leaves to its
// owner - and copied into this browser; a draft of the account, also one
// sent back for fixes, can be deleted, and a published one opens its page
// at its address (#837) and can be edited as a new version, which keeps
// taking answers until the new one is published. A draft of this browser
// that became such a quiz offers both too, once the account's list has it.
export const getMyQuizMenuItems = (
  quiz: MyQuiz,
  i18n: I18n,
  handlers: MyQuizHandlers,
): ActionMenuItem[] => {
  const tryOut: ActionMenuItem = {
    key: "try",
    icon: playIcon,
    label: i18n._(msg`Wypróbuj`),
    to: PATHS.editorTry(quiz.id),
  };
  const duplicate: ActionMenuItem = {
    key: "duplicate",
    icon: copyIcon,
    label: i18n._(msg`Duplikuj`),
    onSelect: () => handlers.onDuplicate(quiz.id),
  };
  const exportFile: ActionMenuItem = {
    key: "export",
    icon: downloadIcon,
    label: i18n._(msg`Eksportuj do pliku`),
    onSelect: () => handlers.onExport(quiz.id),
  };
  const withdraw: ActionMenuItem = {
    key: "withdraw",
    icon: undoIcon,
    label: i18n._(msg`Wycofaj ze sprawdzania`),
    onSelect: () => handlers.onWithdraw(quiz),
  };
  const copy: ActionMenuItem = {
    key: "copy",
    icon: copyIcon,
    label: i18n._(msg`Kopia na tym urządzeniu`),
    onSelect: () => handlers.onCopy(quiz.id),
  };
  const send = (label: string): ActionMenuItem => ({
    key: "send",
    icon: sendIcon,
    label,
    onSelect: () => handlers.onSend(quiz),
  });

  const remove: ActionMenuItem = {
    key: "delete",
    icon: trashIcon,
    label: i18n._(msg`Usuń`),
    isDanger: true,
    onSelect: () => handlers.onDelete(quiz),
  };

  const published: ActionMenuItem[] = [
    ...(quiz.address === undefined
      ? []
      : [
          {
            key: "open",
            icon: linkIcon,
            label: i18n._(msg`Otwórz stronę quizu`),
            to: PATHS.quiz(quiz.address),
          },
        ]),
    {
      key: "new-version",
      icon: pencilIcon,
      label: i18n._(msg`Edytuj jako nową wersję`),
      onSelect: () => handlers.onNewVersion(quiz),
    },
  ];

  if (quiz.source === "device") {
    if (quiz.status === "in-review")
      return [tryOut, withdraw, duplicate, exportFile];

    const isPublished =
      quiz.status === "published" || quiz.status === "unlisted";

    return [
      ...(isPublished && quiz.publishedId !== undefined ? published : []),
      tryOut,
      duplicate,
      exportFile,
      remove,
    ];
  }

  switch (quiz.status) {
    case "draft":
      return [send(i18n._(msg`Wyślij do sprawdzenia`)), copy, remove];
    case "returned":
      return [send(i18n._(msg`Wyślij ponownie`)), copy, remove];
    case "in-review":
      return [withdraw, copy];
    case "published":
    case "unlisted":
      return [...published, copy];
    default:
      return [copy];
  }
};

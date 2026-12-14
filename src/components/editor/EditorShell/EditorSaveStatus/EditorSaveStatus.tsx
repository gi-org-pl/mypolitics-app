import { Trans, useLingui } from "@lingui/react/macro";

import checkmarkIcon from "@/assets/icons/checkmark.svg";
import { DRAFT_KEPT_ERRORS } from "@/constants/draft-store";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import {
  ACTION_CLASS_NAME,
  NOT_SENT_TEXT,
  NOT_SENT_TEXTS,
  SAVED_TEXT,
  SAVED_TEXTS,
} from "./EditorSaveStatus.constants";
import type { EditorSaveStatusProps } from "./EditorSaveStatus.types";

// The line under the title: where the draft stands and whether it is saved -
// saved, saving, waiting for review, or not saved with a retry and an export
// of the version in memory. A conflict is explained by its own modal; the
// line only offers the export. A send the API did not take leaves the draft
// saved: the line says it was not sent, and why when the author can act on
// it (no account, a language the API does not have, an
// orientation or a category the API copy still uses); a withdrawal it did
// not take, that the quiz still waits. A signed-in creator's draft counts as
// saved once it is on the account too, and the line says so; until then it
// says the draft is saving, kept on this device while the API does not
// answer, or not saved on the account, with a retry, when the API refused
// it.
export const EditorSaveStatus = ({
  saveStatus,
  quizStatus,
  isReady,
  error,
  accountStatus = "off",
  onRetry,
  onRetryAccount,
  onExport,
}: EditorSaveStatusProps) => {
  const { i18n } = useLingui();
  const isFailed = saveStatus === "failed" || saveStatus === "conflict";
  const notSent =
    quizStatus === "draft" &&
    saveStatus === "saved" &&
    error &&
    DRAFT_KEPT_ERRORS.includes(error)
      ? (NOT_SENT_TEXTS[error] ?? NOT_SENT_TEXT)
      : undefined;
  const isSaved =
    quizStatus !== "in_review" && saveStatus === "saved" && !notSent;
  const isSaving =
    quizStatus !== "in_review" &&
    (saveStatus === "saving" ||
      saveStatus === "unsaved" ||
      (isSaved && accountStatus === "pending"));
  const isAccountFailed = isSaved && accountStatus === "failed";
  const savedText = SAVED_TEXTS[accountStatus] ?? SAVED_TEXT;

  return (
    <p
      role="status"
      className="flex min-w-0 flex-wrap items-center gap-x-1.5 text-sm leading-4.5 text-gi-primary/60"
    >
      {quizStatus === "in_review" && (
        <span className="flex items-center gap-1.5 font-bold text-gi-orange-hover">
          <span aria-hidden className="size-1.5 rounded-full bg-current" />
          <Trans>Czeka na sprawdzenie</Trans>
        </span>
      )}
      {quizStatus === "in_review" && error === "remote" && (
        <span className="font-bold text-gi-red">
          <Trans>Nie wycofano - spróbuj za chwilę</Trans>
        </span>
      )}
      {quizStatus !== "in_review" && isFailed && (
        <>
          <span className="font-bold text-gi-red">
            <Trans>Nie zapisano</Trans>
          </span>
          {saveStatus === "failed" && (
            <button
              type="button"
              onClick={onRetry}
              className={ACTION_CLASS_NAME}
            >
              <Trans>Ponów</Trans>
            </button>
          )}
          <button
            type="button"
            onClick={onExport}
            className={ACTION_CLASS_NAME}
          >
            <Trans>Eksportuj</Trans>
          </button>
        </>
      )}
      {isSaving && <Trans>Zapisywanie…</Trans>}
      {isAccountFailed && (
        <>
          <span className="font-bold text-gi-red">
            <Trans>Nie zapisano na koncie</Trans>
          </span>
          <button
            type="button"
            onClick={onRetryAccount}
            className={ACTION_CLASS_NAME}
          >
            <Trans>Ponów</Trans>
          </button>
        </>
      )}
      {notSent && (
        <span className="font-bold text-gi-red">{i18n._(notSent)}</span>
      )}
      {isSaved && !isSaving && !isAccountFailed && (
        <span className="flex items-center gap-1.5">
          {isReady && (
            <span
              aria-hidden
              className={`${ICON_MASK_CLASS_NAME} size-2.5 mask-contain text-gi-green`}
              style={getIconMaskStyle(checkmarkIcon)}
            />
          )}
          {i18n._(isReady ? savedText.ready : savedText.draft)}
        </span>
      )}
    </p>
  );
};

import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { useRef } from "react";

import uploadIcon from "@/assets/icons/upload.svg";
import { MyQuizAlert } from "@/components/editor/MyQuizAlert/MyQuizAlert";
import { TALL_OUTLINED_BUTTON_CLASS_NAME } from "@/constants/button";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { MY_QUIZZES_IMPORT_MESSAGES } from "@/constants/my-quizzes";
import { useEditorDraft } from "@/utils/editor/useEditorDraft";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { ReplaceContentModal } from "./ReplaceContentModal/ReplaceContentModal";
import { ReplaceStatus } from "./ReplaceStatus/ReplaceStatus";
import { useReplaceFile } from "./utils/useReplaceFile";

// The last section of the basics tab: a quiz file whose content takes the
// place of the draft's, after a confirmation that compares the two. Under it,
// why a file was refused, or that the content was replaced, with the way
// back.
export const BasicsReplace = () => {
  const { t, i18n } = useLingui();
  const { replacement, swapContent } = useEditorDraft();
  const { picked, isAsking, problem, pick, confirm, cancel, dismissProblem } =
    useReplaceFile();
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <section
      aria-label={t`Zastąp treść quizu`}
      className="relative flex w-full flex-col gap-3 rounded-2xl bg-white p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <h2 className="text-base leading-5 font-bold text-gi-primary">
          {t`Zastąp treść quizu`}
        </h2>
        <Button
          type="outlined"
          variant="primary"
          onClick={() => inputRef.current?.click()}
          LeftIcon={
            <span
              aria-hidden="true"
              className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain`}
              style={getIconMaskStyle(uploadIcon)}
            />
          }
          className={TALL_OUTLINED_BUTTON_CLASS_NAME}
        >
          {t`Wybierz plik`}
        </Button>
        <input
          ref={inputRef}
          type="file"
          accept=".json,application/json"
          tabIndex={-1}
          aria-hidden="true"
          className="hidden"
          onChange={(event) => {
            const files = Array.from(event.currentTarget.files ?? []);

            // The same file can be picked again after it was refused.
            event.currentTarget.value = "";
            void pick(files);
          }}
        />
      </div>
      {problem && (
        <MyQuizAlert
          isFramed
          message={i18n._(MY_QUIZZES_IMPORT_MESSAGES[problem])}
          onDismiss={dismissProblem}
        />
      )}
      <ReplaceStatus replacement={replacement} onSwap={swapContent} />
      <ReplaceContentModal
        isOpen={isAsking}
        picked={picked}
        onConfirm={confirm}
        onCancel={cancel}
      />
    </section>
  );
};

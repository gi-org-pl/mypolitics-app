import { useLingui } from "@lingui/react/macro";
import { useRef } from "react";

import spinnerIcon from "@/assets/icons/spinner-ring.svg";
import uploadIcon from "@/assets/icons/upload.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { MyQuizzesImportButtonProps } from "./MyQuizzesImportButton.types";

// The import button: a round button beside the new quiz link that opens the
// browser's file picker for quizzes saved from the editor, any number at
// once. While the files are read it turns and takes no press.
export const MyQuizzesImportButton = ({
  isImporting,
  onImport,
}: MyQuizzesImportButtonProps) => {
  const { t } = useLingui();
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <>
      <button
        type="button"
        aria-label={t`Importuj z pliku`}
        title={t`Importuj z pliku`}
        aria-busy={isImporting}
        disabled={isImporting}
        onClick={() => inputRef.current?.click()}
        className={`flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-full border border-gi-primary/20 bg-white text-gi-primary hover:bg-gi-ash disabled:cursor-progress ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
      >
        {isImporting ? (
          <img
            src={spinnerIcon}
            alt=""
            className="size-5 max-w-none animate-spin motion-reduce:animate-none"
          />
        ) : (
          <span
            aria-hidden="true"
            className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain`}
            style={getIconMaskStyle(uploadIcon)}
          />
        )}
      </button>
      <input
        ref={inputRef}
        type="file"
        multiple
        accept=".json,application/json"
        tabIndex={-1}
        aria-hidden="true"
        className="hidden"
        onChange={(event) => {
          const files = Array.from(event.currentTarget.files ?? []);

          // The same files can be picked again after a failure.
          event.currentTarget.value = "";
          if (files.length > 0) onImport(files);
        }}
      />
    </>
  );
};

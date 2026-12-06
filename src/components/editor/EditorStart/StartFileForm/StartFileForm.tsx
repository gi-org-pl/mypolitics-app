import { Button } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";
import { type ChangeEvent, useId, useRef } from "react";

import { TALL_OUTLINED_BUTTON_CLASS_NAME } from "@/constants/button";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import {
  DRAFT_TEXT_PLACEHOLDER,
  FILE_ERROR_MESSAGES,
} from "./StartFileForm.constants";
import type { StartFileFormProps } from "./StartFileForm.types";
import { readFileText } from "./utils/readFileText";

// "Z pliku": a draft file saved by the editor ("Eksportuj"), chosen from the
// disk or pasted as text, and why it cannot be read when it cannot.
export const StartFileForm = ({
  text,
  fileName,
  error,
  onChange,
}: StartFileFormProps) => {
  const { i18n } = useLingui();
  const input = useRef<HTMLInputElement>(null);
  const textId = useId();
  const errorId = useId();

  const choose = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = await readFileText(event.target.files);

    if (file) onChange(file);
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <input
          ref={input}
          type="file"
          accept=".json,application/json"
          className="sr-only"
          tabIndex={-1}
          aria-hidden
          onChange={choose}
        />
        <Button
          type="outlined"
          variant="primary"
          className={TALL_OUTLINED_BUTTON_CLASS_NAME}
          onClick={() => input.current?.click()}
        >
          <Trans>Wybierz plik</Trans>
        </Button>
        {fileName && (
          <span className="min-w-0 text-sm leading-5 wrap-break-word text-gi-primary">
            {fileName}
          </span>
        )}
      </div>
      <label
        htmlFor={textId}
        className="text-sm leading-5 font-medium text-gi-primary"
      >
        <Trans>albo wklej treść pliku</Trans>
      </label>
      <textarea
        id={textId}
        rows={5}
        value={fileName ? "" : text}
        placeholder={DRAFT_TEXT_PLACEHOLDER}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onChange({ text: event.target.value, name: "" })}
        className={`w-full resize-y rounded-2xl border border-gi-dark-ash px-4 py-3 text-base leading-5 text-gi-primary placeholder:text-gi-primary/50 ${FOCUS_CLASS_NAME}`}
      />
      {error && (
        <p id={errorId} role="alert" className="text-sm leading-5 text-gi-red">
          {i18n._(FILE_ERROR_MESSAGES[error])}
        </p>
      )}
    </div>
  );
};

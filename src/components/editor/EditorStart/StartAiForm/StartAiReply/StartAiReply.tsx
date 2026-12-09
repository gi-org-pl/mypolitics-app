import { Button } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";
import { type ChangeEvent, useRef, useState } from "react";

import uploadIcon from "@/assets/icons/upload.svg";
import { QUIET_BUTTON_CLASS_NAME } from "@/constants/button";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { readFileText } from "@/utils/file/readFileText";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { AI_REPLY_PLACEHOLDER } from "./StartAiReply.constants";
import type { StartAiReplyProps } from "./StartAiReply.types";

// The assistant's reply: pasted whole into one box - words around the code
// block are fine - or, less often, a file the assistant gave, chosen from the
// disk. A chosen file's name stands under the box, which then stays empty.
export const StartAiReply = ({
  reply,
  labelledBy,
  problemsId,
  onChange,
}: StartAiReplyProps) => {
  const input = useRef<HTMLInputElement>(null);
  const [isUnreadable, setIsUnreadable] = useState(false);

  const choose = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = await readFileText(event.target.files);

    // The same file can be chosen again after it failed or was replaced.
    event.target.value = "";
    if (!file) return;
    setIsUnreadable("isUnreadable" in file);
    if (!("isUnreadable" in file)) onChange(file);
  };

  return (
    <div className="flex flex-col gap-2">
      <textarea
        aria-labelledby={labelledBy}
        rows={6}
        value={reply.name ? "" : reply.text}
        placeholder={AI_REPLY_PLACEHOLDER}
        spellCheck={false}
        aria-invalid={problemsId ? true : undefined}
        aria-describedby={problemsId}
        onChange={(event) => {
          setIsUnreadable(false);
          onChange({ text: event.target.value, name: "" });
        }}
        className={`w-full resize-y rounded-2xl border border-gi-dark-ash px-4 py-3 text-base leading-5 text-gi-primary placeholder:text-gi-primary/50 ${FOCUS_CLASS_NAME}`}
      />
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <input
          ref={input}
          type="file"
          accept=".json,.md,.txt,application/json,text/markdown,text/plain"
          className="sr-only"
          tabIndex={-1}
          aria-hidden
          onChange={choose}
        />
        <Button
          type="ghost"
          variant="primary"
          onClick={() => input.current?.click()}
          LeftIcon={
            <span
              aria-hidden="true"
              className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain`}
              style={getIconMaskStyle(uploadIcon)}
            />
          }
          className={QUIET_BUTTON_CLASS_NAME}
        >
          <Trans>Wybierz plik z odpowiedzią</Trans>
        </Button>
        {reply.name && (
          <span className="min-w-0 text-sm leading-5 wrap-break-word text-gi-primary">
            {reply.name}
          </span>
        )}
      </div>
      {isUnreadable && (
        <p role="alert" className="text-sm leading-5 text-gi-red">
          <Trans>
            Nie udało się odczytać tego pliku. Wybierz go jeszcze raz.
          </Trans>
        </p>
      )}
    </div>
  );
};

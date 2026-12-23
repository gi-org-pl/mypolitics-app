import { useLingui } from "@lingui/react/macro";
import { useContext, useId, useRef, useState } from "react";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { QuizVoiceContext } from "@/utils/module-scene/quizVoiceContext";
import { toTrimmedText } from "@/utils/text/toTrimmedText";

import type { AuthorNoteProps } from "./AuthorNote.types";
import { AuthorNoteMark } from "./AuthorNoteMark/AuthorNoteMark";
import { useIsClipped } from "./utils/useIsClipped";

// What the author of the quiz says of a module, as something they say: a
// speech bubble under their mark and name. The line breaks are kept, a long
// text is folded to its first lines, and without a text there is nothing.
export const AuthorNote = ({ text }: AuthorNoteProps) => {
  const { t } = useLingui();
  const voice = useContext(QuizVoiceContext);
  const note = toTrimmedText(text) ?? "";
  const textId = useId();
  const textRef = useRef<HTMLParagraphElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const isClipped = useIsClipped(textRef, note);

  if (!note) return null;

  return (
    <figure className="flex min-w-0 flex-col gap-2">
      <figcaption className="flex min-w-0 items-center gap-2 text-sm leading-5 font-bold text-gi-primary">
        <AuthorNoteMark imageUrl={voice?.imageUrl} />
        <span className="min-w-0 truncate">
          {voice?.name ?? t`Od twórców quizu`}
        </span>
      </figcaption>
      <blockquote className="relative rounded-2xl bg-gi-ash px-4 py-3 text-sm leading-5 text-gi-primary before:absolute before:-top-1 before:left-3 before:size-2 before:rotate-45 before:bg-gi-ash">
        <p
          ref={textRef}
          id={textId}
          className={`relative wrap-break-word whitespace-pre-line ${isOpen ? "" : "line-clamp-4"}`}
        >
          {note}
        </p>
        {(isClipped || isOpen) && (
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls={textId}
            onClick={() => setIsOpen((wasOpen) => !wasOpen)}
            className={`-mx-4 -mb-3 block w-[calc(100%+2rem)] cursor-pointer rounded-b-2xl px-4 pt-2 pb-3 text-left leading-6 font-bold underline underline-offset-2 ${FOCUS_CLASS_NAME}`}
          >
            {isOpen ? t`Mniej` : t`Więcej`}
          </button>
        )}
      </blockquote>
    </figure>
  );
};

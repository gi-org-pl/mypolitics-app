import { useLingui } from "@lingui/react/macro";

import pencilIcon from "@/assets/icons/pencil.svg";
import { EDITOR_ENTITY_ATTRIBUTE } from "@/constants/editor";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { QUIZ_TITLE_MAX_LENGTH } from "@/constants/quiz-draft";
import { useTitleField } from "@/utils/editor/useTitleField";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import type { EditorTitleProps } from "./EditorTitle.types";

// The quiz's title, typed in place: it looks like the heading of the editor
// with a pencil, and is a field. It saves while typed in, Escape puts the
// title from before back. With no title it shows "Bez tytułu". A draft that takes
// no edits shows the title alone, without the field's outline and pencil. A
// field is no heading, so the heading of the page stands beside it, for screen
// readers alone; it follows the typing and is no live region, so that no
// letter is announced.
export const EditorTitle = ({
  title,
  isReadOnly = false,
  onRename,
}: EditorTitleProps) => {
  const { t } = useLingui();
  const field = useTitleField(title, onRename);

  return (
    <>
      <h1 className="sr-only">{title.trim() || t`Bez tytułu`}</h1>
      <label
        {...{ [EDITOR_ENTITY_ATTRIBUTE]: "quiz.title" }}
        className={`flex h-10 max-w-full min-w-0 items-center overflow-hidden gap-2 rounded-xl border px-3 text-gi-primary md:h-auto md:gap-2.5 md:px-3.5 md:py-1.5 ${isReadOnly ? "border-transparent" : "cursor-text border-gi-ash focus-within:border-gi-primary"}`}
      >
        <input
          type="text"
          aria-label={t`Tytuł quizu`}
          placeholder={t`Bez tytułu`}
          maxLength={QUIZ_TITLE_MAX_LENGTH}
          readOnly={isReadOnly}
          className="field-sizing-content max-w-full min-w-0 flex-1 truncate bg-transparent text-lg leading-6 font-bold outline-none placeholder:text-gi-primary/50 md:text-2xl md:leading-7.5"
          {...field}
        />
        {!isReadOnly && (
          <span
            aria-hidden
            className={`${ICON_MASK_CLASS_NAME} size-3 mask-contain md:size-3.5`}
            style={getIconMaskStyle(pencilIcon)}
          />
        )}
      </label>
    </>
  );
};

import { useLingui } from "@lingui/react/macro";
import { useState } from "react";

import alignLeftIcon from "@/assets/icons/align-left.svg";
import linkIcon from "@/assets/icons/link.svg";
import { AnimatedHeight } from "@/components/shared/AnimatedHeight/AnimatedHeight";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { EDIT_ONLY_CLASS_NAME } from "@/constants/read-only";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { RichTextLinkForm } from "./RichTextLinkForm/RichTextLinkForm";
import type { RichTextToolbarProps } from "./RichTextToolbar.types";
import { getToolbarButtonClassName } from "./utils/getToolbarButtonClassName";
import { useToolbarState } from "./utils/useToolbarState";

// The four formats over the text, each pressed while the selection has it.
// The link opens a small form under the bar for its address; the field
// grows to it and the form fades in.
export const RichTextToolbar = ({ editor }: RichTextToolbarProps) => {
  const { t } = useLingui();
  const state = useToolbarState(editor);
  const [isLinkOpen, setIsLinkOpen] = useState(false);

  return (
    <>
      <div
        role="toolbar"
        aria-label={t`Formatowanie`}
        className={`${EDIT_ONLY_CLASS_NAME} flex items-center gap-1 border-b border-gi-ash px-2 py-1`}
      >
        <button
          type="button"
          aria-label={t`Pogrubienie`}
          aria-pressed={state.bold}
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`${getToolbarButtonClassName(state.bold)} font-bold`}
        >
          B
        </button>
        <button
          type="button"
          aria-label={t`Kursywa`}
          aria-pressed={state.italic}
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`${getToolbarButtonClassName(state.italic)} italic`}
        >
          I
        </button>
        <button
          type="button"
          aria-label={t`Link`}
          aria-pressed={state.link}
          aria-expanded={isLinkOpen}
          onClick={() => setIsLinkOpen((open) => !open)}
          className={getToolbarButtonClassName(state.link || isLinkOpen)}
        >
          <span
            aria-hidden
            className={`${ICON_MASK_CLASS_NAME} h-3 w-4 mask-contain`}
            style={getIconMaskStyle(linkIcon)}
          />
        </button>
        <button
          type="button"
          aria-label={t`Lista`}
          aria-pressed={state.list}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={getToolbarButtonClassName(state.list)}
        >
          <span
            aria-hidden
            className={`${ICON_MASK_CLASS_NAME} size-3 mask-contain`}
            style={getIconMaskStyle(alignLeftIcon)}
          />
        </button>
      </div>
      <AnimatedHeight>
        {isLinkOpen && (
          <RichTextLinkForm
            // Another link selected while the form is open starts it afresh
            // with that link's address.
            key={state.href}
            href={state.href}
            onSave={(href) => {
              editor
                .chain()
                .focus()
                .extendMarkRange("link")
                .setLink({ href })
                .run();
              setIsLinkOpen(false);
            }}
            onRemove={() => {
              editor.chain().focus().extendMarkRange("link").unsetLink().run();
              setIsLinkOpen(false);
            }}
            onCancel={() => setIsLinkOpen(false)}
          />
        )}
      </AnimatedHeight>
    </>
  );
};

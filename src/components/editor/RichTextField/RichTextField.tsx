import { EditorContent } from "@tiptap/react";

import { TINT_CLASS_NAME } from "@/constants/motion";

import { RICH_TEXT_CONTENT_CLASS_NAME } from "./RichTextField.constants";
import type { RichTextFieldProps } from "./RichTextField.types";
import { RichTextToolbar } from "./RichTextToolbar/RichTextToolbar";
import { useRichTextEditor } from "./utils/useRichTextEditor";

// A quiz text the author formats as they see it: bold, italic, a link and
// a bulleted list from the toolbar or the usual shortcuts. It is stored as
// Markdown, which the author never sees, and there is no mode to switch.
export const RichTextField = (props: RichTextFieldProps) => {
  const editor = useRichTextEditor(props);

  return (
    <div
      className={`flex w-full flex-col overflow-hidden rounded-2xl border border-gi-light-gray-dark bg-white focus-within:border-gi-primary ${TINT_CLASS_NAME}`}
    >
      {editor && <RichTextToolbar editor={editor} />}
      <EditorContent editor={editor} className={RICH_TEXT_CONTENT_CLASS_NAME} />
    </div>
  );
};

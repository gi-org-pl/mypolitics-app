import { useEditor } from "@tiptap/react";
import { useEffect } from "react";

import { createRichTextExtensions } from "@/utils/rich-text/createRichTextExtensions";

import type { RichTextFieldProps } from "../RichTextField.types";

// The editor of the field: it reads the Markdown it is given and hands back
// Markdown on every change. A value changed from outside - an import, a
// restored draft - replaces the text without reporting a change.
export const useRichTextEditor = ({
  label,
  value,
  onChange,
}: RichTextFieldProps) => {
  const editor = useEditor({
    extensions: createRichTextExtensions(),
    content: value,
    contentType: "markdown",
    immediatelyRender: false,
    editorProps: {
      attributes: {
        "aria-label": label,
        "aria-multiline": "true",
        role: "textbox",
      },
    },
    // Without the blank lines a list leaves at the end of the text.
    onUpdate: ({ editor: changed }) =>
      onChange(changed.getMarkdown().trimEnd()),
  });

  useEffect(() => {
    if (editor && value.trimEnd() !== editor.getMarkdown().trimEnd()) {
      editor.commands.setContent(value, {
        contentType: "markdown",
        emitUpdate: false,
      });
    }
  }, [editor, value]);

  return editor;
};

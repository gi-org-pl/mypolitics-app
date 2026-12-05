import { type Editor, useEditorState } from "@tiptap/react";

// Which formats the selection has, kept in step with the editor.
export const useToolbarState = (editor: Editor) =>
  useEditorState({
    editor,
    selector: ({ editor: current }) => ({
      bold: current.isActive("bold"),
      italic: current.isActive("italic"),
      link: current.isActive("link"),
      list: current.isActive("bulletList"),
      href: (current.getAttributes("link").href as string | undefined) ?? "",
    }),
  });

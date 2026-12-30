import type { EditorViewerProps } from "../EditorViewer.types";

export type EditorViewerHeaderProps = Pick<
  EditorViewerProps,
  "backLink" | "onEdit" | "isOpening"
> & {
  title?: string; // a quiz without a title gets a placeholder
};

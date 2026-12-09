import type { EduMaterialsPreviewItemProps } from "./EduMaterialsPreviewItem.types";

// One material of the section: its page and, under it, one line on what it
// holds.
export const EduMaterialsPreviewItem = ({
  caption,
  children,
}: EduMaterialsPreviewItemProps) => (
  <li className="flex w-full flex-col items-center gap-3">
    {children}
    <p className="max-w-90 text-center text-sm leading-5 text-gi-primary">
      {caption}
    </p>
  </li>
);

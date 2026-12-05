import { Badge } from "@gi-org-pl/athena";

import type { EditorCountProps } from "./EditorCount.types";

// The neutral counter of the editor: how many things are left on a tab or in
// "Do uzupełnienia". It is never red - red belongs to a field's own error.
export const EditorCount = ({ count, description }: EditorCountProps) => (
  <Badge
    size="small"
    className="h-5 min-w-5 shrink-0 justify-center rounded-full border-0 bg-gi-dark-ash px-1.5 text-xs leading-3.5 font-bold text-gi-primary"
  >
    <span aria-hidden={description ? true : undefined}>{count}</span>
    {description && <span className="sr-only">{description}</span>}
  </Badge>
);

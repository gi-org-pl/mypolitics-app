import type { RefObject } from "react";

import type { CategoryOption } from "@/types/editor";

export interface GhostQuestionCategoryMenuProps {
  menuId: string;
  menuRef: RefObject<HTMLDivElement | null>;
  categories: readonly CategoryOption[];
  categoryId: string | null; // one of `categories`, or null: no category
  onPick: (categoryId: string | null) => void;
}

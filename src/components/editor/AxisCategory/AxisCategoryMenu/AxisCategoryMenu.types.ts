import type { RefObject } from "react";

import type { CategoryOption } from "@/types/editor";

export interface AxisCategoryMenuProps {
  menuId: string;
  menuRef: RefObject<HTMLDivElement | null>;
  categories: readonly CategoryOption[];
  categoryId: string | null; // one of `categories`, or null: no category
  isGroupLead: boolean;
  onPick: (categoryId: string | null) => void;
  onGroupLeadChange: (groupLead: boolean) => void;
}

import type { RefObject } from "react";

import type { CategoryOption } from "@/types/editor";

export interface CategoryMenuProps {
  menuId: string;
  menuRef: RefObject<HTMLDivElement | null>;
  label: string; // names the menu: whose category it picks
  categories: readonly CategoryOption[];
  categoryId: string | null; // one of `categories`, or null: no category
  onPick: (categoryId: string | null) => void;
}

import type { CategoryOption } from "@/types/editor";

export interface AxisCategoryValue {
  categoryId: string | null; // null: the axis has no category
  groupLead: boolean; // the axis names the group of its category
}

export interface AxisCategoryProps {
  categories: readonly CategoryOption[]; // the quiz's categories, in their order
  value: AxisCategoryValue;
  onChange: (value: AxisCategoryValue) => void;
}

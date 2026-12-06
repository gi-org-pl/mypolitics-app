import type { CategoryOption } from "@/types/editor";

import type { AxisCategoryValue } from "../../AxisCategory/AxisCategory.types";
import type { EditorGripProps } from "../../EditorGrip/EditorGrip.types";

export interface AxisRowHeadProps {
  title: string; // "" while the axis has no title yet
  kind: string;
  category: AxisCategoryValue;
  categories: readonly CategoryOption[];
  handleProps?: EditorGripProps["handleProps"]; // none: no grip (the axis drawer)
  onRename: (title: string) => void;
  onCategoryChange: (value: AxisCategoryValue) => void;
  onKindChange: (kind: string) => void;
  onDelete: () => void; // asks for the confirmation
}

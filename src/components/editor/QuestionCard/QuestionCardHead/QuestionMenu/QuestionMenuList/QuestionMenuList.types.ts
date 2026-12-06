import type { RefObject } from "react";

import type { QuestionMenuItem } from "../QuestionMenu.types";

export interface QuestionMenuListProps {
  menuId: string;
  menuRef: RefObject<HTMLDivElement | null>;
  title: string; // "Pytanie n": names the menu, and heads the sheet
  items: readonly QuestionMenuItem[];
  isSheet: boolean; // a phone: a sheet from the bottom instead of a menu under the button
  onClose: () => void;
}

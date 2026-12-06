import type { RefObject } from "react";

import type { MyQuizLayout } from "@/types/my-quizzes";

import type { MyQuizMenuItem } from "../MyQuizMenu.types";

export interface MyQuizMenuListProps {
  menuId: string;
  menuRef: RefObject<HTMLDivElement | null>;
  title: string; // the quiz's: names the menu, and heads the sheet
  items: MyQuizMenuItem[];
  layout: MyQuizLayout;
  onClose: () => void;
}

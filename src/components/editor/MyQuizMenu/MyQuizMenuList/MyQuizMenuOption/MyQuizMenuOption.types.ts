import type { MyQuizMenuItem } from "../../MyQuizMenu.types";

export interface MyQuizMenuOptionProps {
  item: MyQuizMenuItem;
  onClose: () => void;
}

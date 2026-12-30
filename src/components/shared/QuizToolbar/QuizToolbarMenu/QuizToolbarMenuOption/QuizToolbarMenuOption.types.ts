import type { QuizToolbarOption } from "../../QuizToolbar.types";

export interface QuizToolbarMenuOptionProps
  extends Omit<QuizToolbarOption, "value"> {
  onClick: () => void;
}

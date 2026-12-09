import type { QuestionMenuItem } from "../../QuestionMenu.types";

export interface QuestionMenuOptionProps {
  item: QuestionMenuItem;
  isSheet: boolean; // a phone's sheet: 48 px rows
  onClose: () => void;
}

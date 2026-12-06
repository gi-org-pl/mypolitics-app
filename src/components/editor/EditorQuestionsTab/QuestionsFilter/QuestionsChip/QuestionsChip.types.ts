export interface QuestionsChipProps {
  name: string; // "Wszystkie" or a category's name
  count: number; // the questions it shows
  isActive: boolean;
  onSelect: () => void;
}

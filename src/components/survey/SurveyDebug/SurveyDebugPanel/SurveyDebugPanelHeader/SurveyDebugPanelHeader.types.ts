export interface SurveyDebugPanelHeaderProps {
  isOpen: boolean;
  contentId: string; // the element the toggle shows and hides
  onToggle: () => void;
}

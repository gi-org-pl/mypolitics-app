export interface SurveyResultMessageProps {
  text: string;
  actionLabel: string; // the name of the one button
  onAction: () => void;
}

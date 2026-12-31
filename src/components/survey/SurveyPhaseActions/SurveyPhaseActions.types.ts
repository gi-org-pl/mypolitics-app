export interface SurveyPhaseActionsProps {
  primaryLabel: string; // passed translated
  onPrimary: () => void;
  isPrimaryDisabled?: boolean; // default false
  primaryDisabledReason?: string; // read by assistive technology while the primary button is off
  onSkip?: () => void; // the quiet button beside it, left out without it
  skipLabel?: string; // passed translated; without it the quiet button says that the phase is skipped
}

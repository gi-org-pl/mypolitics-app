export interface SurveyOptionsProps {
  // Which options the quiz has; the dialog shows a block for each.
  hasCheckpoints: boolean;
  canSwipe: boolean; // the device has it too
  hasDemographics: boolean;
  areCheckpointsOn: boolean;
  onCheckpointsChange: (areOn: boolean) => void;
  isResetDisabled: boolean; // nothing to start over from yet, or not on offer
  onReset: () => void;
}

export interface SurveyOptionsProps {
  // Which options the quiz has; the dialog shows a block for each.
  hasCheckpoints: boolean;
  hasDemographics: boolean;
  areCheckpointsOn: boolean;
  onCheckpointsChange: (areOn: boolean) => void;
}

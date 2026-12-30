export interface SurveyOptionsProps {
  hasCheckpoints: boolean; // the quiz can have them
  areCheckpointsOn: boolean;
  onCheckpointsChange: (areOn: boolean) => void;
  canSwipe: boolean; // the quiz and the device have answering by swiping
}

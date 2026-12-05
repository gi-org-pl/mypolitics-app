export interface GroupLeadChoiceProps {
  isChecked: boolean;
  isDisabled: boolean; // the axis has no category, so it has no group to name
  onChange: (isChecked: boolean) => void;
}

import type { DemographicsOption } from "@/types/survey";
import type { DemographicsOptionItem } from "../SurveyDemographicsField.types";

export const getOptionItems = (
  options: DemographicsOption[],
  onChange: (value: string) => void,
  value?: string,
): DemographicsOptionItem[] =>
  options.map((option) => ({
    label: option.label,
    isSelected: option.value === value,
    onClick: () => onChange(option.value),
  }));

import type { DemographicsOption } from "@/types/survey";

export const getSelectedOption = (
  options: DemographicsOption[],
  value?: string,
): DemographicsOption | undefined =>
  options.find((option) => option.value === value);

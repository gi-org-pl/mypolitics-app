import type { MessageDescriptor } from "@lingui/core";

import type {
  DemographicsFieldId,
  DemographicsOptions,
  DemographicsValues,
} from "@/types/survey";

export type DemographicsFieldWidth = "half" | "full";

export interface DemographicsField {
  id: DemographicsFieldId;
  name: MessageDescriptor;
  width: DemographicsFieldWidth;
}

export interface SurveyDemographicsFieldsProps {
  options: DemographicsOptions;
  values: DemographicsValues;
  onChange: (values: DemographicsValues) => void;
  isDisabled?: boolean;
}

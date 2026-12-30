import type { ActionList } from "@gi-org-pl/athena";
import type { ComponentProps } from "react";

import type { DemographicsOption } from "@/types/survey";

import type { DemographicsFieldWidth } from "../SurveyDemographicsFields.types";

export type DemographicsOptionItem = ComponentProps<
  typeof ActionList
>["items"][number];

export interface SurveyDemographicsFieldProps {
  name: string;
  width: DemographicsFieldWidth;
  options: DemographicsOption[];
  value?: string;
  isDisabled?: boolean;
  onChange: (value: string) => void;
}

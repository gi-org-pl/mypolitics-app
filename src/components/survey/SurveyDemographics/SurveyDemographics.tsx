import { useState } from "react";

import { SurveyDemographicsFields } from "@/components/survey/SurveyDemographicsFields/SurveyDemographicsFields";

import type { SurveyDemographicsProps } from "./SurveyDemographics.types";
import { SurveyDemographicsHeader } from "./SurveyDemographicsHeader/SurveyDemographicsHeader";
import { SurveyDemographicsInfo } from "./SurveyDemographicsInfo/SurveyDemographicsInfo";
import { SurveyDemographicsModal } from "./SurveyDemographicsModal/SurveyDemographicsModal";

export const SurveyDemographics = ({
  options,
  values,
  onChange,
  isDisabled = false,
  hasIdentityCard = true,
}: SurveyDemographicsProps) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <div className="flex w-full min-w-0 flex-col gap-4">
      <SurveyDemographicsHeader hasIdentityCard={hasIdentityCard} />
      <SurveyDemographicsFields
        options={options}
        values={values}
        onChange={onChange}
        isDisabled={isDisabled}
      />
      <SurveyDemographicsInfo onExplain={() => setIsDialogOpen(true)} />
      <SurveyDemographicsModal
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
      />
    </div>
  );
};

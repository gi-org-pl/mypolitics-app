import { useLingui } from "@lingui/react/macro";
import { SurveyDemographicsField } from "./SurveyDemographicsField/SurveyDemographicsField";
import { DEMOGRAPHICS_FIELDS } from "./SurveyDemographicsFields.constants";
import type { SurveyDemographicsFieldsProps } from "./SurveyDemographicsFields.types";
import { getNextValues } from "./utils/getNextValues";

// The four fields of the demographics, wherever they are filled in or
// changed.
export const SurveyDemographicsFields = ({
  options,
  values,
  onChange,
  isDisabled = false,
}: SurveyDemographicsFieldsProps) => {
  const { t } = useLingui();

  return (
    <div className="grid grid-cols-2 gap-2">
      {DEMOGRAPHICS_FIELDS.map((field) => (
        <SurveyDemographicsField
          key={field.id}
          name={t(field.name)}
          width={field.width}
          options={options[field.id]}
          value={values[field.id]}
          isDisabled={isDisabled}
          onChange={(value) => onChange(getNextValues(values, field.id, value))}
        />
      ))}
    </div>
  );
};

import { Trans, useLingui } from "@lingui/react/macro";

import avatarsImage from "@/assets/images/survey/demographics-avatars.png";
import { FIELD_WIDTH_CLASS_NAME } from "@/components/survey/SurveyDemographicsFields/SurveyDemographicsField/SurveyDemographicsField.constants";
import { DEMOGRAPHICS_FIELDS } from "@/components/survey/SurveyDemographicsFields/SurveyDemographicsFields.constants";

import type { SurveyDemographicsCheckProps } from "./SurveyDemographicsCheck.types";

// The demographics given before, in words, under the question whether they are
// still right. The card is the one over the fields of the form, and the values
// stand where the fields have them.
export const SurveyDemographicsCheck = ({
  options,
  values,
}: SurveyDemographicsCheckProps) => {
  const { t } = useLingui();

  return (
    <div className="flex w-full min-w-0 flex-col gap-2.5 rounded-2xl bg-gi-dark-ash p-4 text-gi-primary">
      <div className="flex items-center justify-between gap-2.5">
        <h2 className="min-w-0 text-2xl leading-[29px] font-bold text-balance wrap-break-word">
          <Trans>Czy to nadal Twoje dane?</Trans>
        </h2>
        <img
          src={avatarsImage}
          alt=""
          width={104}
          height={64}
          className="h-auto w-26 min-w-0 shrink object-contain"
        />
      </div>
      <hr className="-mb-px border-gi-dark-gray/10" />
      <p className="font-(family-name:--font-family-poppins) text-base leading-[19px] wrap-break-word">
        <Trans>
          Wyślemy je z&nbsp;odpowiedziami z&nbsp;quizu i&nbsp;z&nbsp;badania.
        </Trans>
      </p>
      <dl className="grid grid-cols-2 gap-x-2 gap-y-4 rounded-xl bg-white p-4 text-gi-dark-gray">
        {DEMOGRAPHICS_FIELDS.map(({ id, name, width }) => (
          <div
            key={id}
            className={`flex min-w-0 flex-col gap-1 wrap-break-word ${FIELD_WIDTH_CLASS_NAME[width]}`}
          >
            <dt className="text-sm leading-5">{t(name)}</dt>
            <dd className="text-base leading-5 font-bold">
              {options[id].find(({ value }) => value === values[id])?.label}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

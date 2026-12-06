import { Input, TextArea } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import { OrientationTypeSelect } from "@/components/editor/OrientationTypeSelect/OrientationTypeSelect";

import { OrientationColorField } from "../OrientationColorField/OrientationColorField";
import {
  ORIENTATION_INPUT_CLASS_NAME,
  ORIENTATION_LONG_TEXT_AREA_CLASS_NAME,
  ORIENTATION_SHORT_TEXT_AREA_CLASS_NAME,
  ORIENTATION_TEXT_AREA_WRAPPER_CLASS_NAME,
} from "../OrientationForm.constants";
import { OrientationFormField } from "../OrientationFormField/OrientationFormField";
import { OrientationNameField } from "../OrientationNameField/OrientationNameField";
import type { OrientationFormFieldsProps } from "./OrientationFormFields.types";

// The fields of the orientation form, 16 px apart: Nazwa, Typ (every kind),
// Kolor (the palette), Krótki opis, then Długi opis and Strona internetowa,
// which may stay empty.
export const OrientationFormFields = ({
  idPrefix,
  nameRef,
  values,
  isNameMissing,
  isNameTaken,
  isReplacingForms,
  isWebsiteInvalid = false,
  isPhone,
  onChange,
}: OrientationFormFieldsProps) => {
  const { t } = useLingui();
  const id = (field: string) => `${idPrefix}-${field}`;

  return (
    <div className="flex w-full flex-col gap-4">
      <OrientationFormField label={t`Nazwa`} htmlFor={id("name")}>
        <OrientationNameField
          id={id("name")}
          inputRef={nameRef}
          value={values.name}
          isMissing={isNameMissing}
          isTaken={isNameTaken}
          isReplacingForms={isReplacingForms}
          onChange={(name) => onChange("name", name)}
        />
      </OrientationFormField>
      <OrientationFormField label={t`Typ`}>
        <OrientationTypeSelect
          value={values.kind}
          onChange={(kind) => onChange("kind", kind)}
        />
      </OrientationFormField>
      <OrientationFormField label={t`Kolor`} labelId={id("color")}>
        <OrientationColorField
          labelId={id("color")}
          value={values.color}
          isPhone={isPhone}
          onChange={(color) => onChange("color", color)}
        />
      </OrientationFormField>
      <OrientationFormField label={t`Krótki opis`} htmlFor={id("description")}>
        <div className={ORIENTATION_TEXT_AREA_WRAPPER_CLASS_NAME}>
          <TextArea
            id={id("description")}
            rows={1}
            value={values.description}
            className={ORIENTATION_SHORT_TEXT_AREA_CLASS_NAME}
            onChange={(description) => onChange("description", description)}
          />
        </div>
      </OrientationFormField>
      <OrientationFormField
        label={t`Długi opis`}
        htmlFor={id("full-description")}
        isOptional
      >
        <div className={ORIENTATION_TEXT_AREA_WRAPPER_CLASS_NAME}>
          <TextArea
            id={id("full-description")}
            rows={2}
            value={values.fullDescription}
            className={ORIENTATION_LONG_TEXT_AREA_CLASS_NAME}
            onChange={(fullDescription) =>
              onChange("fullDescription", fullDescription)
            }
          />
        </div>
      </OrientationFormField>
      <OrientationFormField
        label={t`Strona internetowa`}
        htmlFor={id("website")}
        isOptional
      >
        <Input
          id={id("website")}
          type="url"
          inputMode="url"
          autoComplete="url"
          placeholder="https://"
          value={values.website}
          isError={isWebsiteInvalid}
          errorText={
            isWebsiteInvalid
              ? t`Podaj cały adres, zaczynając od https://`
              : undefined
          }
          className={ORIENTATION_INPUT_CLASS_NAME}
          onChange={(website) => onChange("website", website)}
        />
      </OrientationFormField>
    </div>
  );
};

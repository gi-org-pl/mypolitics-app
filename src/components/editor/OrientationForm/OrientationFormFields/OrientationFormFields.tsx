import { Input, TextArea } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import { OrientationTypeSelect } from "@/components/editor/OrientationTypeSelect/OrientationTypeSelect";
import {
  EDITOR_INPUT_CLASS_NAME,
  EDITOR_LONG_TEXT_AREA_CLASS_NAME,
  EDITOR_SHORT_TEXT_AREA_CLASS_NAME,
  EDITOR_TEXT_AREA_WRAPPER_CLASS_NAME,
} from "@/constants/editor";

import { OrientationAvatarSection } from "../OrientationAvatarSection/OrientationAvatarSection";
import { OrientationColorField } from "../OrientationColorField/OrientationColorField";
import {
  ORIENTATION_AVATAR_PLACE_CLASS_NAME,
  ORIENTATION_FIELDS_CLASS_NAME,
} from "../OrientationForm.constants";
import { OrientationFormField } from "../OrientationFormField/OrientationFormField";
import { OrientationNameField } from "../OrientationNameField/OrientationNameField";
import type { OrientationFormFieldsProps } from "./OrientationFormFields.types";

// The fields of the orientation form, 16 px apart: Nazwa, Typ (every kind),
// Kolor (the palette), Krótki opis, then Długi opis and Strona internetowa,
// which may stay empty; and the avatar - after Kolor on a phone, in the
// right column on a computer.
export const OrientationFormFields = ({
  idPrefix,
  nameRef,
  values,
  isNameMissing,
  isNameTaken,
  isReplacingForms,
  isWebsiteInvalid = false,
  usedSymbols,
  usedIcons,
  usedParties,
  isPartyMissing = false,
  isPhone,
  onChange,
}: OrientationFormFieldsProps) => {
  const { t } = useLingui();
  const id = (field: string) => `${idPrefix}-${field}`;

  return (
    <div className={ORIENTATION_FIELDS_CLASS_NAME}>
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
      <OrientationAvatarSection
        idPrefix={idPrefix}
        name={values.name}
        color={values.color}
        look={values}
        usedSymbols={usedSymbols}
        usedIcons={usedIcons}
        usedParties={usedParties}
        partySearchId={id("party")}
        isPartyMissing={isPartyMissing}
        className={ORIENTATION_AVATAR_PLACE_CLASS_NAME}
        onChange={(key, value) => onChange(key, value)}
      />
      <OrientationFormField label={t`Krótki opis`} htmlFor={id("description")}>
        <div className={EDITOR_TEXT_AREA_WRAPPER_CLASS_NAME}>
          <TextArea
            id={id("description")}
            rows={1}
            value={values.description}
            className={EDITOR_SHORT_TEXT_AREA_CLASS_NAME}
            onChange={(description) => onChange("description", description)}
          />
        </div>
      </OrientationFormField>
      <OrientationFormField
        label={t`Długi opis`}
        htmlFor={id("full-description")}
        isOptional
      >
        <div className={EDITOR_TEXT_AREA_WRAPPER_CLASS_NAME}>
          <TextArea
            id={id("full-description")}
            rows={2}
            value={values.fullDescription}
            className={EDITOR_LONG_TEXT_AREA_CLASS_NAME}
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
          className={EDITOR_INPUT_CLASS_NAME}
          onChange={(website) => onChange("website", website)}
        />
      </OrientationFormField>
    </div>
  );
};

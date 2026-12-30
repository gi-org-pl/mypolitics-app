import { Input } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import { FADE_IN_CLASS_NAME } from "@/constants/motion";

import type { BasicsImageUrlFieldProps } from "./BasicsImageUrlField.types";
import { useQuizImageUrl } from "./utils/useQuizImageUrl";

// The field of one image of the quiz for an admin: the https address of the
// image, with the image shown under it once it loads. An address the API
// refuses, a logo that is not an SVG (the pages draw a logo in white, which
// only a vector file allows), or an address that shows no image, is named
// under the field and leaves the quiz without that image.
export const BasicsImageUrlField = ({ field }: BasicsImageUrlFieldProps) => {
  const { t, i18n } = useLingui();
  const image = useQuizImageUrl(field.key);
  const label = i18n._(field.label);
  const errorText =
    image.problem === "not-https"
      ? t`Adres musi zaczynać się od https://`
      : image.problem === "not-svg"
        ? t`Logo musi być plikiem SVG`
        : image.problem === "unloadable"
          ? t`Nie udało się wczytać obrazu z tego adresu`
          : undefined;

  return (
    <div className="flex w-full flex-col gap-2">
      <Input
        label={label}
        type="url"
        inputMode="url"
        placeholder="https://"
        autoComplete="off"
        value={image.text}
        isError={errorText !== undefined}
        errorText={errorText}
        helper={image.isNotUploaded ? t`Plik nie został wysłany` : undefined}
        onChange={image.change}
      />
      {image.previewUrl && (
        <img
          key={image.previewUrl}
          src={image.previewUrl}
          alt={label}
          onLoad={image.onLoad}
          onError={image.onError}
          className={`max-h-40 max-w-full self-start rounded-2xl border border-gi-light-gray-dark object-contain ${FADE_IN_CLASS_NAME}`}
        />
      )}
    </div>
  );
};

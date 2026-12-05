import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";

import uploadIcon from "@/assets/icons/upload.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { IMAGE_DROP_ERRORS } from "./ImageDrop.constants";
import type { ImageDropProps } from "./ImageDrop.types";
import { useImageDrop } from "./utils/useImageDrop";

// An image of the quiz - the banner or the logo: a dashed field to choose a
// file in or drop one on, with its requirements written inside. A file that
// breaks a rule is not taken, and the field says why. A chosen image is
// shown with a way to remove it.
export const ImageDrop = ({
  label,
  requirements,
  rules,
  previewUrl,
  onFile,
  onRemove,
  readSize,
}: ImageDropProps) => {
  const { t } = useLingui();
  const inputId = useId();
  const errorId = useId();
  const { isOver, error, take, dragProps } = useImageDrop({
    rules,
    onFile,
    readSize,
  });

  return (
    <div className="flex w-full flex-col gap-1.5">
      <span className="text-sm leading-5 font-bold text-gi-primary">
        {label}
      </span>
      {previewUrl ? (
        <div className="flex w-full flex-col items-start gap-2">
          <img
            src={previewUrl}
            alt={label}
            className="max-h-40 rounded-2xl border border-gi-light-gray-dark object-contain"
          />
          {onRemove && (
            <button
              type="button"
              onClick={onRemove}
              className={`text-sm leading-5 font-bold text-gi-red underline ${FOCUS_CLASS_NAME}`}
            >
              <Trans>Usuń obraz</Trans>
            </button>
          )}
        </div>
      ) : (
        <label
          htmlFor={inputId}
          data-testid="image-drop"
          data-over={isOver || undefined}
          {...dragProps}
          className={`flex w-full cursor-pointer flex-col items-center gap-1 rounded-2xl border border-dashed px-4 py-5 text-center focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-gi-primary ${error ? "border-gi-red" : isOver ? "border-2 border-gi-primary bg-gi-blue-lightest" : "border-gi-gray"}`}
        >
          <span className="flex size-9 items-center justify-center rounded-full bg-gi-ash text-gi-primary">
            <span
              className={`${ICON_MASK_CLASS_NAME} size-4 mask-contain`}
              style={getIconMaskStyle(uploadIcon)}
            />
          </span>
          <span className="text-sm leading-5 font-bold text-gi-primary">
            <Trans>Wybierz plik</Trans>
          </span>
          <span className="text-xs leading-4 text-gi-dark-gray">
            <Trans>albo przeciągnij tutaj</Trans>
          </span>
          <span className="text-xs leading-4 text-gi-dark-gray">
            {requirements}
          </span>
          {error && (
            <span
              id={errorId}
              role="alert"
              className="text-xs leading-4 font-bold text-gi-red"
            >
              {t(IMAGE_DROP_ERRORS[error])}
            </span>
          )}
          <input
            id={inputId}
            type="file"
            accept={rules.types.join(",")}
            aria-describedby={error ? errorId : undefined}
            className="sr-only"
            onChange={(event) => {
              void take(event.target.files?.[0]);
              event.target.value = "";
            }}
          />
        </label>
      )}
    </div>
  );
};

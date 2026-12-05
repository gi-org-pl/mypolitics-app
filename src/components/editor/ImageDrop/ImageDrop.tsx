import { Trans } from "@lingui/react/macro";
import { useId } from "react";

import downloadIcon from "@/assets/icons/download.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { FADE_IN_CLASS_NAME, TINT_CLASS_NAME } from "@/constants/motion";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { IMAGE_DROP_WIDTH_CLASS_NAME } from "./ImageDrop.constants";
import type { ImageDropProps } from "./ImageDrop.types";
import { ImageDropMessage } from "./ImageDropMessage/ImageDropMessage";
import { useImageDrop } from "./utils/useImageDrop";

// An image of the quiz - the banner or the logo: a dashed field, 150 px
// tall, to choose a file in or drop one on, with its requirements written
// inside. A file that
// breaks a rule is not taken, and the field says why. A chosen image is
// shown with a way to remove it. The file input is named by the field's
// label, and described by the requirements and the error.
export const ImageDrop = ({
  label,
  shape = "wide",
  requirements,
  rules,
  previewUrl,
  onFile,
  onRemove,
  readSize,
}: ImageDropProps) => {
  const inputId = useId();
  const errorId = useId();
  const labelId = useId();
  const hintId = useId();
  const { isOver, error, take, dragProps } = useImageDrop({
    rules,
    onFile,
    readSize,
  });

  return (
    <div
      className={`flex flex-col gap-1.5 ${IMAGE_DROP_WIDTH_CLASS_NAME[shape]}`}
    >
      <span
        id={labelId}
        className="text-sm leading-5 font-medium text-gi-primary"
      >
        {label}
      </span>
      {previewUrl ? (
        <div className="flex w-full flex-col items-start gap-2">
          <img
            src={previewUrl}
            alt={label}
            className={`max-h-40 rounded-2xl border border-gi-light-gray-dark object-contain ${FADE_IN_CLASS_NAME}`}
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
          className={`flex h-37.5 w-full cursor-pointer flex-col items-center justify-center gap-1.5 rounded-2xl bg-white p-3 text-center focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-gi-primary ${TINT_CLASS_NAME} ${error ? "border border-gi-red" : isOver ? "border-2 border-dashed border-gi-primary bg-gi-blue-lightest" : "border border-dashed border-gi-light-gray-dark"}`}
        >
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gi-ash text-gi-primary">
            <span
              className={`${ICON_MASK_CLASS_NAME} size-4 mask-contain`}
              style={getIconMaskStyle(downloadIcon)}
            />
          </span>
          <span className="text-sm leading-4.5 font-bold text-gi-primary">
            <Trans>Wybierz plik</Trans>
          </span>
          <span className="text-xs leading-4 text-gi-primary/60">
            <Trans>albo przeciągnij tutaj</Trans>
          </span>
          <span id={hintId} className="text-xs leading-4 text-gi-primary/60">
            {requirements}
          </span>
          {error && <ImageDropMessage id={errorId} error={error} />}
          <input
            id={inputId}
            type="file"
            accept={rules.types.join(",")}
            aria-labelledby={labelId}
            aria-describedby={error ? `${hintId} ${errorId}` : hintId}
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

import { useLingui } from "@lingui/react/macro";

import { FADE_IN_CLASS_NAME } from "@/constants/motion";

import type { ImageDropMessageProps } from "./ImageDropMessage.types";

const MEGABYTE = 1024 * 1024;

// What the field says about a file it did not take, with what was found:
// "Ten plik ma 4 MB. Wybierz mniejszy." The requirements stay above it.
export const ImageDropMessage = ({ id, error }: ImageDropMessageProps) => {
  const { t, i18n } = useLingui();

  const text = (() => {
    switch (error.code) {
      case "type":
        return t`Ten format pliku nie pasuje.`;
      case "size": {
        const megabytes = i18n.number(error.bytes / MEGABYTE, {
          maximumFractionDigits: 1,
        });
        return t`Ten plik ma ${megabytes} MB. Wybierz mniejszy.`;
      }
      case "dimensions":
        return t`Ten obraz ma ${error.width} × ${error.height} px.`;
      case "unreadable":
        return t`Nie udało się odczytać obrazu.`;
    }
  })();

  return (
    <span
      id={id}
      role="alert"
      className={`text-xs leading-4 font-bold text-gi-red ${FADE_IN_CLASS_NAME}`}
    >
      {text}
    </span>
  );
};

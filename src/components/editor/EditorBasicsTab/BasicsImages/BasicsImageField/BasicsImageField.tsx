import { useLingui } from "@lingui/react/macro";

import { ImageDrop } from "@/components/editor/ImageDrop/ImageDrop";

import type { BasicsImageFieldProps } from "./BasicsImageField.types";
import { useQuizImage } from "./utils/useQuizImage";

// The field of one image of the quiz: the image chosen before, or the drop
// field with its requirements; a file that passes them is stored with the
// draft and becomes the image.
export const BasicsImageField = ({ field }: BasicsImageFieldProps) => {
  const { i18n } = useLingui();
  const image = useQuizImage(field.key);

  return (
    <ImageDrop
      label={i18n._(field.label)}
      shape={field.shape}
      requirements={i18n._(field.requirements)}
      rules={field.rules}
      previewUrl={image.previewUrl}
      onFile={image.choose}
      onRemove={image.remove}
    />
  );
};

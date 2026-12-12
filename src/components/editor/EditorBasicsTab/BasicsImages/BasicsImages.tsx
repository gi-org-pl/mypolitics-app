import { useLingui } from "@lingui/react/macro";

import { useAuthSession } from "@/utils/auth/useAuthSession";
import { canSetQuizImages } from "@/utils/editor/canSetQuizImages";
import { QUIZ_IMAGE_FIELDS } from "./BasicsImages.constants";
import { BasicsImageUrlField } from "./BasicsImageUrlField/BasicsImageUrlField";

// Obrazy: the quiz's optional banner and logo, as addresses. The API takes
// them from admins only, so for anyone else the section is not there.
export const BasicsImages = () => {
  const { t } = useLingui();
  const { session } = useAuthSession();

  if (!canSetQuizImages(session)) return null;

  return (
    <section
      aria-label={t`Obrazy`}
      className="flex w-full flex-col gap-4 rounded-2xl bg-white p-4"
    >
      <h2 className="flex min-h-8 items-center text-base leading-5 font-bold text-gi-primary">{t`Obrazy`}</h2>
      {QUIZ_IMAGE_FIELDS.map((field) => (
        <BasicsImageUrlField key={field.key} field={field} />
      ))}
    </section>
  );
};

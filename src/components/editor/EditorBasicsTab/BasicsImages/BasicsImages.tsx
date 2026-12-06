import { useLingui } from "@lingui/react/macro";
import { BasicsImageField } from "./BasicsImageField/BasicsImageField";
import { QUIZ_IMAGE_FIELDS } from "./BasicsImages.constants";

// Obrazy: the quiz's optional banner and logo. They are kept with the draft
// in this browser; the requirements sit inside each field.
export const BasicsImages = () => {
  const { t } = useLingui();

  return (
    <section
      aria-label={t`Obrazy`}
      className="flex w-full flex-col gap-4 rounded-2xl bg-white p-4"
    >
      <h2 className="flex min-h-8 items-center text-base leading-5 font-bold text-gi-primary">{t`Obrazy`}</h2>
      {QUIZ_IMAGE_FIELDS.map((field) => (
        <BasicsImageField key={field.key} field={field} />
      ))}
    </section>
  );
};

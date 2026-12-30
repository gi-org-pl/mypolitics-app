import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";

import posterPicture from "@/assets/images/edu/poster.webp";
import scenarioPicture from "@/assets/images/edu/scenario-first-page.webp";
import worksheetPicture from "@/assets/images/edu/worksheet-first-page.webp";
import { QUIZ_LANDING_CONTAINER_CLASS_NAME } from "@/constants/quiz-landing";

import { EduMaterialsPreviewItem } from "./EduMaterialsPreviewItem/EduMaterialsPreviewItem";
import { EduMaterialsPreviewPage } from "./EduMaterialsPreviewPage/EduMaterialsPreviewPage";

// What a teacher takes to class, shown as the pages themselves on a light
// band: the first page of the first lesson scenario and of its worksheet, and
// the poster, each as in its file. One line under each says what it holds.
// One column on a phone, three from the tablet up.
export const EduMaterialsPreview = () => {
  const { t } = useLingui();
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="w-full bg-gi-ash py-12 md:py-16"
    >
      <div
        className={`${QUIZ_LANDING_CONTAINER_CLASS_NAME} flex flex-col gap-8`}
      >
        <h2
          id={headingId}
          className="font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-gi-primary md:text-[40px] md:leading-12"
        >
          <Trans>Co dostajesz do lekcji</Trans>
        </h2>
        <ul className="grid grid-cols-1 justify-items-center gap-8 md:grid-cols-3">
          <EduMaterialsPreviewItem
            caption={
              <Trans>
                Scenariusz: dla kogo, cele lekcji, materiały i przebieg 45
                minut.
              </Trans>
            }
          >
            <EduMaterialsPreviewPage
              src={scenarioPicture}
              alt={t`Pierwsza strona scenariusza 1: Polska i jej sąsiedzi`}
            />
          </EduMaterialsPreviewItem>
          <EduMaterialsPreviewItem
            caption={
              <Trans>
                Karta pracy do każdego scenariusza: zadania sprawdzające wiedzę
                i własną opinię ucznia.
              </Trans>
            }
          >
            <EduMaterialsPreviewPage
              src={worksheetPicture}
              alt={t`Pierwsza strona karty pracy do scenariusza 1`}
            />
          </EduMaterialsPreviewItem>
          <EduMaterialsPreviewItem
            caption={
              <Trans>
                Plakat do klasy i infografiki do wyświetlenia na lekcji.
              </Trans>
            }
          >
            <EduMaterialsPreviewPage
              src={posterPicture}
              alt={t`Plakat „Poznaj siebie i innych”`}
            />
          </EduMaterialsPreviewItem>
        </ul>
      </div>
    </section>
  );
};

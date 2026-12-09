import { Trans } from "@lingui/react/macro";
import { useId } from "react";

import { QUIZ_LANDING_CONTAINER_CLASS_NAME } from "@/constants/quiz-landing";

import { EduPlaceholder } from "../EduPlaceholder/EduPlaceholder";
import { EduMaterialsPreviewItem } from "./EduMaterialsPreviewItem/EduMaterialsPreviewItem";
import { EduMaterialsPreviewScenario } from "./EduMaterialsPreviewScenario/EduMaterialsPreviewScenario";
import { EduMaterialsPreviewWorksheet } from "./EduMaterialsPreviewWorksheet/EduMaterialsPreviewWorksheet";

// What a teacher takes to class, shown as the pages themselves on a light
// band: the first page of a lesson scenario and of its worksheet, set from
// the guide's content draft, and the place of the poster the designer has
// yet to make. One line under each says what it holds. One column on a
// phone, three from the tablet up.
export const EduMaterialsPreview = () => {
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
                Scenariusz: cele, przebieg 45 minut, pytania do dyskusji,
                materiały i bibliografia.
              </Trans>
            }
          >
            <EduMaterialsPreviewScenario />
          </EduMaterialsPreviewItem>
          <EduMaterialsPreviewItem
            caption={
              <Trans>
                Karta pracy do każdego scenariusza: wiedza, zadanie z tabelą i
                własna opinia ucznia.
              </Trans>
            }
          >
            <EduMaterialsPreviewWorksheet />
          </EduMaterialsPreviewItem>
          <EduMaterialsPreviewItem
            caption={
              <Trans>
                Plakat do klasy i infografiki do wyświetlenia na lekcji.
              </Trans>
            }
          >
            <EduPlaceholder
              title={<Trans>Plakat edukacyjny</Trans>}
              note={
                <Trans>
                  Do zaprojektowania przez grafika - treść plakatu jest w
                  przygotowaniu.
                </Trans>
              }
            />
          </EduMaterialsPreviewItem>
        </ul>
      </div>
    </section>
  );
};

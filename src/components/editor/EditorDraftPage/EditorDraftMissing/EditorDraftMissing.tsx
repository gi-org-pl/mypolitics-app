import { Button } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";
import { Link } from "react-router";

import { TALL_BUTTON_CLASS_NAME } from "@/constants/button";
import { NOTICE_CARD_CLASS_NAME } from "@/constants/notice";
import { PATHS } from "@/constants/paths";
import type { EditorDraftMissingProps } from "./EditorDraftMissing.types";

// No draft to open: none with this id in this browser (drafts live in the
// browser they were made in), or one this app cannot read. Either way the
// way on is the list of the author's quizzes.
export const EditorDraftMissing = ({ reason }: EditorDraftMissingProps) => (
  <section className={NOTICE_CARD_CLASS_NAME}>
    <h1 className="text-xl leading-6.5 font-bold">
      {reason === "not-found" ? (
        <Trans>Nie ma takiego szkicu</Trans>
      ) : (
        <Trans>Tego szkicu nie da się otworzyć</Trans>
      )}
    </h1>
    <p>
      {reason === "not-found" ? (
        <Trans>
          Szkice są zapisane w przeglądarce, w której powstały. Ten mógł zostać
          usunięty albo powstać w innej przeglądarce.
        </Trans>
      ) : (
        <Trans>
          Zapisała go nowsza wersja aplikacji albo zapis jest uszkodzony.
        </Trans>
      )}
    </p>
    <Button
      asChild
      type="primary"
      variant="primary"
      className={TALL_BUTTON_CLASS_NAME}
    >
      <Link to={PATHS.editor}>
        <Trans>Moje quizy</Trans>
      </Link>
    </Button>
  </section>
);

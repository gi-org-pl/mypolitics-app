import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import { SearchField } from "@/components/shared/SearchField/SearchField";

import type { PartyPickerProps } from "./PartyPicker.types";
import { PartyTiles } from "./PartyTiles/PartyTiles";
import { usePartyPickerView } from "./utils/usePartyPickerView";

const NOTE_CLASS_NAME = "text-sm leading-4.5 text-gi-primary/70";

// The party logo of an orientation, from the asset library: a search (by
// name, or by the short name of the id, such as "pis"), the parties that fit
// the orientation's name on top, then every party narrowed by the search, in
// a box that scrolls. Each logo is drawn as takers see it; one another
// orientation has is marked. While the library is read the picker says so;
// when it cannot be read, it offers to try again.
export const PartyPicker = ({
  name,
  parties,
  value,
  usedParties = [],
  searchId,
  errorText,
  onChange,
  onRetry,
}: PartyPickerProps) => {
  const { t } = useLingui();
  const view = usePartyPickerView(
    name,
    parties.status === "ready" ? parties.assets : undefined,
  );
  const tiles = { value, usedParties, onChoose: onChange };
  const searched = view.search.trim();

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <SearchField
        id={searchId}
        label={t`Szukaj partii`}
        value={view.search}
        errorText={errorText}
        onChange={view.setSearch}
      />
      {parties.status === "loading" && (
        <p role="status" className={NOTE_CLASS_NAME}>
          {t`Wczytywanie partii…`}
        </p>
      )}
      {parties.status === "failed" && (
        <div role="alert" className="flex flex-col items-start gap-2">
          <p className={NOTE_CLASS_NAME}>{t`Nie udało się wczytać partii.`}</p>
          <Button type="outlined" variant="primary" onClick={onRetry}>
            {t`Spróbuj ponownie`}
          </Button>
        </div>
      )}
      {parties.status === "ready" && view.suggested.length > 0 && (
        <div
          role="group"
          aria-label={t`Pasujące do nazwy „${name}”`}
          className="flex flex-col gap-2"
        >
          <span className="text-sm leading-4.5 font-bold text-gi-primary/70">
            {t`Pasujące do nazwy „${name}”`}
          </span>
          <PartyTiles parties={view.suggested} {...tiles} />
        </div>
      )}
      {parties.status === "ready" &&
        (view.shown.length === 0 ? (
          <p className={NOTE_CLASS_NAME}>
            {t`Żadna partia nie pasuje do „${searched}”.`}
          </p>
        ) : (
          <div
            role="group"
            aria-label={t`Partie`}
            className="max-h-90 overflow-y-auto overscroll-contain p-0.5"
          >
            <PartyTiles parties={view.shown} {...tiles} />
          </div>
        ))}
    </div>
  );
};

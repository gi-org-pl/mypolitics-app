import { msg } from "@lingui/core/macro";

import type { EduMaterialsPreviewRow } from "./EduMaterialsPreview.types";

// The head of the first scenario, from the guide's content draft.
export const EDU_SCENARIO_SHEET_ROWS: EduMaterialsPreviewRow[] = [
  { term: msg`Dla kogo`, value: msg`Klasa VIII szkoły podstawowej` },
  { term: msg`Temat z podstawy WOS`, value: msg`Sprawy międzynarodowe` },
  { term: msg`Quiz myPolitics`, value: msg`Polska i jej sąsiedzi` },
  {
    term: msg`Cele lekcji`,
    value: msg`Zrozumienie znaczenia relacji Polski z sąsiadami i roli współpracy międzynarodowej`,
  },
  { term: msg`Czas`, value: msg`45 min` },
  {
    term: msg`Przebieg`,
    value: msg`Quiz na telefonach, zbiorcze wyniki, rozmowa o trudnych pytaniach`,
  },
  {
    term: msg`Materiały`,
    value: msg`Mapy sąsiadów Polski, członków UE i NATO`,
  },
  {
    term: msg`Bibliografia`,
    value: msg`Zintegrowana Platforma Edukacyjna, podstawa programowa WOS`,
  },
];

// The tasks of the first scenario's worksheet, from the same draft.
export const EDU_WORKSHEET_TASKS = [
  msg`Zadanie 1. Sprawdź swoją wiedzę!`,
  msg`Zadanie 2. Polska i organizacje międzynarodowe`,
  msg`Zadanie 3. Prawda czy fałsz?`,
  msg`Zadanie 4. Wyraź własną opinię`,
  msg`Zadanie 5. Podsumowanie lekcji`,
];

// The writing lines under the worksheet's first task.
export const EDU_WORKSHEET_LINES = 4;

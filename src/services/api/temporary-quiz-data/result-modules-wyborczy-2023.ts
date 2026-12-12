import type { OwnResultModule } from "@/types/results";

// The result modules of the electoral quiz of 2023 (slug `wyborczy-2023`), a
// quiz the API does not have yet and the mock serves (`quiz-bundle-wyborczy-2023.json`):
// the header over the electoral committees, the committees, the committees
// by category (as the presidential quiz ranks its candidates), the third axis
// of the old compass (left and right), the compass of the economic and the
// social axis - named as the identity quiz names its compass, so that the
// card says where the taker stands, as the old site's compass did - and the
// ideologies. Every identifier is made from the old
// site's (`toMockId`); the axes keep the identifiers of the export of the
// quiz. The comment beside an identifier says which record it is.
export const TEMPORARY_WYBORCZY_2023_RESULT_MODULES: OwnResultModule[] = [
  {
    id: "9df02453-b970-4837-8212-05f8c07a2b46", // the header of the electoral quiz of 2023
    type: "header",
    position: 0,
    orientationIds: [
      "64ffa0f9-2a4d-4d20-8007-7769a7000000",
      "64ffa101-2a4d-4d20-8007-7769e6000000",
      "64ffa105-2a4d-4d20-8007-7769e8000000",
      "64ffa109-2a4d-4d20-8007-7769eb000000",
      "64ffa113-2a4d-4d20-8007-7769ee000000",
      "651c4794-7ccf-4d00-8008-324aca000000",
    ],
    axisIds: [],
  },
  {
    id: "4b703906-193f-4a4c-9015-c8f0fa3745b3", // its committees
    type: "horizontal_bar",
    position: 1,
    column: "start",
    orientationIds: [
      "64ffa0f9-2a4d-4d20-8007-7769a7000000",
      "64ffa101-2a4d-4d20-8007-7769e6000000",
      "64ffa105-2a4d-4d20-8007-7769e8000000",
      "64ffa109-2a4d-4d20-8007-7769eb000000",
      "64ffa113-2a4d-4d20-8007-7769ee000000",
      "651c4794-7ccf-4d00-8008-324aca000000",
    ],
    axisIds: [],
    config: [
      {
        key: "visibleRows",
        value: 6,
      },
    ],
    copies: [
      {
        key: "title",
        value: {
          pl: "Komitety wyborcze",
          en: "Electoral committees",
        },
      },
    ],
  },
  {
    id: "0afac952-da25-4af8-b8a1-e94be23789c0", // its committees by category
    type: "horizontal_bar",
    position: 2,
    column: "end",
    orientationIds: [
      "64ffa0f9-2a4d-4d20-8007-7769a7000000",
      "64ffa101-2a4d-4d20-8007-7769e6000000",
      "64ffa105-2a4d-4d20-8007-7769e8000000",
      "64ffa109-2a4d-4d20-8007-7769eb000000",
      "64ffa113-2a4d-4d20-8007-7769ee000000",
      "651c4794-7ccf-4d00-8008-324aca000000",
    ],
    axisIds: [],
    config: [
      {
        key: "groupBy",
        value: "category",
      },
    ],
    copies: [
      {
        key: "title",
        value: {
          pl: "Kategorie",
          en: "Categories",
        },
      },
    ],
  },
  {
    id: "ee1c13b1-0125-4d64-8228-b69c3fdd37b0", // its left-right axis
    type: "double_axis",
    position: 3,
    column: "start",
    orientationIds: [],
    axisIds: ["cda599d2-6738-46f3-b1c2-dd707e49f6e8"],
    copies: [
      {
        key: "description",
        value: {
          pl: "Oś łączy Twoje poglądy gospodarcze i światopoglądowe w jeden wynik: pokazuje, czy w sumie jest Ci bliżej do lewicy, czy do prawicy.",
          en: "The axis combines your economic and social views into one result: it shows whether you are closer to the left or to the right overall.",
        },
      },
    ],
  },
  {
    id: "caaf5658-d27e-4e91-9ded-766f725addc5", // its compass
    type: "nolan_chart",
    position: 4,
    column: "start",
    orientationIds: [],
    axisIds: [
      "e9832aa8-30ef-4f7e-8c34-441ffe14ba8c",
      "d29dfd41-2750-441a-adbb-dd9ef95525f2",
    ],
    copies: [
      {
        key: "description",
        value: {
          pl: "Każda odpowiedź w teście przesuwa cię w lewo, prawo, do góry lub w dół, podsumowujemy i prezentujemy ten wynik na wykresie Nolana, czyli tzw. kompasie politycznym",
          en: "Every answer in the test moves you left, right, up or down; we add them up and show the result on a Nolan chart, the so-called political compass",
        },
      },
      {
        key: "label.centre",
        value: {
          pl: "Centrowy",
          en: "Centrist",
        },
      },
      {
        key: "label.horizontalStartModerate",
        value: {
          pl: "Lewicowy gospodarczo",
          en: "Economically left-wing",
        },
      },
      {
        key: "label.horizontalEndModerate",
        value: {
          pl: "Prawicowy gospodarczo",
          en: "Economically right-wing",
        },
      },
      {
        key: "label.horizontalStartExtreme",
        value: {
          pl: "Lewicowy gospodarczo",
          en: "Economically left-wing",
        },
      },
      {
        key: "label.horizontalEndExtreme",
        value: {
          pl: "Prawicowy gospodarczo",
          en: "Economically right-wing",
        },
      },
      {
        key: "label.verticalStartModerate",
        value: {
          pl: "Lewicowy obyczajowo",
          en: "Socially left-wing",
        },
      },
      {
        key: "label.verticalEndModerate",
        value: {
          pl: "Prawicowy obyczajowo",
          en: "Socially right-wing",
        },
      },
      {
        key: "label.verticalStartExtreme",
        value: {
          pl: "Lewicowy obyczajowo",
          en: "Socially left-wing",
        },
      },
      {
        key: "label.verticalEndExtreme",
        value: {
          pl: "Prawicowy obyczajowo",
          en: "Socially right-wing",
        },
      },
      {
        key: "label.bottomLeftModerate",
        value: {
          pl: "Lewicowy",
          en: "Left-wing",
        },
      },
      {
        key: "label.bottomLeftExtreme",
        value: {
          pl: "Lewicowy",
          en: "Left-wing",
        },
      },
      {
        key: "label.topRightModerate",
        value: {
          pl: "Prawicowy",
          en: "Right-wing",
        },
      },
      {
        key: "label.topRightExtreme",
        value: {
          pl: "Prawicowy",
          en: "Right-wing",
        },
      },
      {
        key: "label.topLeftModerate",
        value: {
          pl: "Mieszany",
          en: "Mixed",
        },
      },
      {
        key: "label.topLeftExtreme",
        value: {
          pl: "Mieszany",
          en: "Mixed",
        },
      },
      {
        key: "label.bottomRightModerate",
        value: {
          pl: "Mieszany",
          en: "Mixed",
        },
      },
      {
        key: "label.bottomRightExtreme",
        value: {
          pl: "Mieszany",
          en: "Mixed",
        },
      },
    ],
  },
  {
    id: "6714a1db-b42e-4cee-b69f-bd95a305c891", // its ideologies
    type: "horizontal_bar",
    position: 5,
    column: "end",
    orientationIds: [
      "64ff9f1d-2a4d-4d20-8007-77669a000000",
      "64ff9f23-2a4d-4d20-8007-7766e2000000",
      "64ff9f2d-2a4d-4d20-8007-7766e7000000",
      "64ff9f33-2a4d-4d20-8007-7766e9000000",
      "64ff9f39-2a4d-4d20-8007-7766ed000000",
      "64ff9f53-2a4d-4d20-8007-7766f7000000",
      "64ff9f5e-2a4d-4d20-8007-7766fd000000",
    ],
    axisIds: [],
    config: [
      {
        key: "visibleRows",
        value: 7,
      },
    ],
    copies: [
      {
        key: "title",
        value: {
          pl: "Ideologie",
          en: "Ideologies",
        },
      },
    ],
  },
];

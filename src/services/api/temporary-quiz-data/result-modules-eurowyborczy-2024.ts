import type { OwnResultModule } from "@/types/results";

// The result modules of the European election quiz of 2024 (slug
// `eurowyborczy-2024`), a quiz the API does not have yet and the mock serves
// (`quiz-bundle-eurowyborczy-2024.json`): the header over the electoral
// committees, the committees, the five attitudes to the European Union, the
// committees by category (as the presidential quiz ranks its candidates) and
// the axis from federalism to euroscepticism. Every identifier is made from
// the old site's (`toMockId`). The comment beside an identifier says which
// record it is.
export const TEMPORARY_EUROWYBORCZY_2024_RESULT_MODULES: OwnResultModule[] = [
  {
    id: "469df1e0-8cd1-4e9c-a2ce-4a33cc91d07e", // the header of the European election quiz
    type: "header",
    position: 0,
    orientationIds: [
      "664b9ea1-21aa-4a90-8007-ed7c14000000",
      "664b9ea5-21aa-4a90-8007-ed7c15000000",
      "664b9ea9-21aa-4a90-8007-ed7c16000000",
      "664b9ead-21aa-4a90-8007-ed7c2a000000",
      "664b9eb1-21aa-4a90-8007-ed7c2c000000",
      "664fcaca-21aa-4a90-8007-f8edf6000000",
      "664fcb8c-21aa-4a90-8007-f8ee66000000",
    ],
    axisIds: [],
  },
  {
    id: "bf193ce1-8e04-4cf4-ae62-23dd68d9f322", // its committees
    type: "horizontal_bar",
    position: 1,
    column: "start",
    orientationIds: [
      "664b9ea1-21aa-4a90-8007-ed7c14000000",
      "664b9ea5-21aa-4a90-8007-ed7c15000000",
      "664b9ea9-21aa-4a90-8007-ed7c16000000",
      "664b9ead-21aa-4a90-8007-ed7c2a000000",
      "664b9eb1-21aa-4a90-8007-ed7c2c000000",
      "664fcaca-21aa-4a90-8007-f8edf6000000",
      "664fcb8c-21aa-4a90-8007-f8ee66000000",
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
          pl: "Komitety wyborcze",
          en: "Electoral committees",
        },
      },
    ],
  },
  {
    id: "7e5539df-f85c-467a-9444-0cd59d743e15", // its attitudes to the European Union
    type: "horizontal_bar",
    position: 2,
    column: "start",
    orientationIds: [
      "664b9ebc-21aa-4a90-8007-ed7c2d000000",
      "664b9ec0-21aa-4a90-8007-ed7c2e000000",
      "664b9ecb-21aa-4a90-8007-ed7c30000000",
      "664b9ed3-21aa-4a90-8007-ed7c33000000",
      "664b9ee0-21aa-4a90-8007-ed7c34000000",
    ],
    axisIds: [],
    config: [
      {
        key: "visibleRows",
        value: 5,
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
      {
        key: "description",
        value: {
          pl: "Pokazujemy, jak blisko Twoich odpowiedzi jest każda z pięciu postaw wobec Unii Europejskiej. Im dłuższy pasek, tym więcej Twoich odpowiedzi wskazuje na tę postawę.",
          en: "This shows how close each of the five attitudes to the European Union is to your answers. The longer the bar, the more of your answers point to that attitude.",
        },
      },
    ],
  },
  {
    id: "74f3d0dc-f2b6-4d84-b4bf-a06980b63c87", // its committees by category
    type: "horizontal_bar",
    position: 3,
    column: "end",
    orientationIds: [
      "664b9ea1-21aa-4a90-8007-ed7c14000000",
      "664b9ea5-21aa-4a90-8007-ed7c15000000",
      "664b9ea9-21aa-4a90-8007-ed7c16000000",
      "664b9ead-21aa-4a90-8007-ed7c2a000000",
      "664b9eb1-21aa-4a90-8007-ed7c2c000000",
      "664fcaca-21aa-4a90-8007-f8edf6000000",
      "664fcb8c-21aa-4a90-8007-f8ee66000000",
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
    id: "dc5e8cc6-833f-4e64-a2ee-6999e47627d1", // its axis from federalism to euroscepticism
    type: "double_axis",
    position: 4,
    column: "end",
    orientationIds: [],
    axisIds: ["691a07b4-78b0-47f0-8007-1caf12000000"],
    copies: [
      {
        key: "description",
        value: {
          pl: "Oś pokazuje, czy Twoje poglądy są bliższe Federalizmowi, czy Eurosceptycyzmowi.",
          en: "The axis shows whether your views are closer to Federalism or to Euroscepticism.",
        },
      },
    ],
  },
];

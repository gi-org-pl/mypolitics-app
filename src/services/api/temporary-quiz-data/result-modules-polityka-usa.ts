import type { OwnResultModule } from "@/types/results";

// The result modules of the quiz on politics in the United States (slug
// `polityka-usa`), a quiz the API does not have yet and the mock serves
// (`quiz-bundle-polityka-usa.json`): the header over the two main parties, the
// parties, the closest of the three profiles of the old site (its traits)
// and the three axes. Every identifier is made from the old site's
// (`toMockId`). The comment beside an identifier says which record it is.
export const TEMPORARY_POLITYKA_USA_RESULT_MODULES: OwnResultModule[] = [
  {
    id: "ebda98a9-9229-4871-bd85-2289af8f05d3", // the header of the quiz on politics in the United States
    type: "header",
    position: 0,
    orientationIds: [
      "604d5de6-4cb5-45b0-8006-9029d8000000",
      "604d5f58-4cb5-45b0-8006-903223000000",
    ],
    axisIds: [],
  },
  {
    id: "e6ce7148-c5dc-4fc3-b439-6592e65abd2c", // its parties
    type: "horizontal_bar",
    position: 1,
    column: "start",
    orientationIds: [
      "604d5de6-4cb5-45b0-8006-9029d8000000",
      "604d5f58-4cb5-45b0-8006-903223000000",
    ],
    axisIds: [],
    copies: [
      {
        key: "title",
        value: {
          pl: "Partie",
          en: "Parties",
        },
      },
    ],
  },
  {
    id: "f6baf419-198c-40ae-9229-d23822e8a59e", // its profiles
    type: "archetype",
    position: 2,
    column: "start",
    orientationIds: [
      "604d64e0-4cb5-45b0-8006-9056dc000000",
      "604d6500-4cb5-45b0-8006-905822000000",
      "604d6558-4cb5-45b0-8006-905b5a000000",
    ],
    axisIds: [],
    config: [
      {
        key: "lowMatch",
        value: "named",
      },
    ],
    copies: [
      {
        key: "title",
        value: {
          pl: "Dominujący profil",
          en: "Top profile",
        },
      },
      {
        key: "description",
        value: {
          pl: "Który z trzech ruchów spoza dwóch głównych partii jest najbliżej Twoich odpowiedzi: Demokratyczni Socjaliści Ameryki, Partia Libertariańska czy zwolennicy Zielonego Nowego Ładu.",
          en: "Which of three movements outside the two main parties is closest to your answers: the Democratic Socialists of America, the Libertarian Party or the supporters of the Green New Deal.",
        },
      },
    ],
  },
  {
    id: "7a17cf77-f59d-4292-8cd1-2e4fbfeab2f9", // its axes
    type: "multi_axis",
    position: 3,
    column: "end",
    orientationIds: [],
    axisIds: [
      "6127da62-dbf2-4490-8006-703603000000",
      "6127da62-dbf2-4490-8006-703604000000",
      "6127da62-dbf2-4490-8006-703605000000",
    ],
    copies: [
      {
        key: "title",
        value: {
          pl: "Osie poglądów",
          en: "Axes",
        },
      },
      {
        key: "description",
        value: {
          pl: "Każda oś zestawia przeciwstawne podejścia w wybranym obszarze na podstawie Twoich odpowiedzi.",
          en: "Each axis compares opposing approaches in a given area based on your answers.",
        },
      },
    ],
  },
];

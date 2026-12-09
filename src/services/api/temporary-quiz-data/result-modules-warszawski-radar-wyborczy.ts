import type { OwnResultModule } from "@/types/results";

// The result modules of the Warsaw election radar of 2024 (slug
// `warszawski-radar-wyborczy`), a quiz the API does not have yet and the mock
// serves (`quiz-bundle-warszawski-radar-wyborczy.json`): the header over the
// five candidates for mayor the answers of the quiz point at, the five
// candidates, and the candidates by category (as the presidential quiz ranks
// its candidates). Every identifier is made from the old site's (`toMockId`). The
// comment beside an identifier says which record it is.
export const TEMPORARY_WARSZAWSKI_RADAR_WYBORCZY_RESULT_MODULES: OwnResultModule[] =
  [
    {
      id: "313e00ea-8d6f-4794-bf77-763949cfbdd5", // the header of the Warsaw election radar
      type: "header",
      position: 0,
      orientationIds: [
        "6604a66a-7ccf-4d00-8008-165904000000",
        "6604a675-7ccf-4d00-8008-165908000000",
        "6604a67d-7ccf-4d00-8008-16590b000000",
        "6604a683-7ccf-4d00-8008-165971000000",
        "6604a690-7ccf-4d00-8008-16598b000000",
      ],
      axisIds: [],
    },
    {
      id: "ea9fbc73-1cc9-4270-8872-8ef80041f00c", // its candidates
      type: "horizontal_bar",
      position: 1,
      column: "start",
      orientationIds: [
        "6604a66a-7ccf-4d00-8008-165904000000",
        "6604a675-7ccf-4d00-8008-165908000000",
        "6604a67d-7ccf-4d00-8008-16590b000000",
        "6604a683-7ccf-4d00-8008-165971000000",
        "6604a690-7ccf-4d00-8008-16598b000000",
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
            pl: "Kandydaci",
            en: "Candidates",
          },
        },
      ],
    },
    {
      id: "5fa6caf1-760a-483a-9ddb-f2735524698c", // its candidates by category
      type: "horizontal_bar",
      position: 2,
      column: "end",
      orientationIds: [
        "6604a66a-7ccf-4d00-8008-165904000000",
        "6604a675-7ccf-4d00-8008-165908000000",
        "6604a67d-7ccf-4d00-8008-16590b000000",
        "6604a683-7ccf-4d00-8008-165971000000",
        "6604a690-7ccf-4d00-8008-16598b000000",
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
  ];

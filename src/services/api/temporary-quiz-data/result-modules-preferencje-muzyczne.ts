import type { OwnResultModule } from "@/types/results";

// The result modules of the quiz on musical taste (slug
// `preferencje-muzyczne`), a quiz the API does not have yet and the mock
// serves (`quiz-bundle-preferencje-muzyczne.json`): the header over the
// twelve listener types at the ends of its axes, its six axes, the closest
// type with its description and its five traits. Every identifier is made
// from the old site's (`toMockId`). The comment beside an identifier says
// which record it is.
export const TEMPORARY_PREFERENCJE_MUZYCZNE_RESULT_MODULES: OwnResultModule[] =
  [
    {
      id: "409c9127-315c-42fa-8b49-1aa07d3265a7", // the header of the quiz on musical taste
      type: "header",
      position: 0,
      orientationIds: [
        "606b0201-9e9c-4380-8006-17c532000000",
        "606b0235-9e9c-4380-8006-17c6fc000000",
        "606b025d-9e9c-4380-8006-17c92a000000",
        "606b026a-9e9c-4380-8006-17c96b000000",
        "606b02b6-9e9c-4380-8006-17cf0e000000",
        "606b02d4-9e9c-4380-8006-17d0e9000000",
        "606b0305-9e9c-4380-8006-17d28a000000",
        "606b0319-9e9c-4380-8006-17d35c000000",
        "606b034b-9e9c-4380-8006-17d433000000",
        "606b0385-9e9c-4380-8006-17d77c000000",
        "606b0406-9e9c-4380-8006-17dae2000000",
        "606b041d-9e9c-4380-8006-17dbf2000000",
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
          key: "label.lowMatch",
          value: {
            pl: "Twoje odpowiedzi nie pasują wyraźnie do żadnego typu słuchacza (mniej niż 50% zgodności).",
            en: "Your answers do not clearly fit any listener type (less than 50% agreement).",
          },
        },
      ],
    },
    {
      id: "e4b7e03d-2140-4cb9-8959-488f94657055", // its axes
      type: "multi_axis",
      position: 1,
      column: "start",
      orientationIds: [],
      axisIds: [
        "606b25e1-9e9c-4380-8006-19ffe3000000",
        "606b25e1-9e9c-4380-8006-19ffe4000000",
        "606b25e1-9e9c-4380-8006-19ffe5000000",
        "606b25e1-9e9c-4380-8006-19ffe6000000",
        "606b25e1-9e9c-4380-8006-19ffe7000000",
        "606b25e1-9e9c-4380-8006-19ffe8000000",
      ],
      copies: [
        {
          key: "title",
          value: {
            pl: "Gust muzyczny",
            en: "Musical taste",
          },
        },
        {
          key: "description",
          value: {
            pl: "Każda oś pokazuje, do którego z dwóch typów słuchacza bliżej jest Twoim odpowiedziom.",
            en: "Each axis shows which of two listener types your answers are closer to.",
          },
        },
      ],
    },
    {
      id: "5d0c70bd-6798-43e7-bae6-a91e14396093", // its closest listener type
      type: "archetype",
      position: 2,
      column: "end",
      orientationIds: [
        "606b0201-9e9c-4380-8006-17c532000000",
        "606b0235-9e9c-4380-8006-17c6fc000000",
        "606b025d-9e9c-4380-8006-17c92a000000",
        "606b026a-9e9c-4380-8006-17c96b000000",
        "606b02b6-9e9c-4380-8006-17cf0e000000",
        "606b02d4-9e9c-4380-8006-17d0e9000000",
        "606b0305-9e9c-4380-8006-17d28a000000",
        "606b0319-9e9c-4380-8006-17d35c000000",
        "606b034b-9e9c-4380-8006-17d433000000",
        "606b0385-9e9c-4380-8006-17d77c000000",
        "606b0406-9e9c-4380-8006-17dae2000000",
        "606b041d-9e9c-4380-8006-17dbf2000000",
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
            pl: "Twój typ słuchacza",
            en: "Your listener type",
          },
        },
      ],
    },
    {
      id: "2e33f344-da85-4131-819b-fea6fdd04360", // its traits
      type: "traits",
      position: 3,
      column: "end",
      orientationIds: [
        "606b03d2-9e9c-4380-8006-17d9cb000000",
        "606b0447-9e9c-4380-8006-17ddc8000000",
        "606b0485-9e9c-4380-8006-17e183000000",
        "606b0494-9e9c-4380-8006-17e437000000",
        "606b1adc-9e9c-4380-8006-192c14000000",
      ],
      axisIds: [],
      copies: [
        {
          key: "title",
          value: {
            pl: "Cechy",
            en: "Traits",
          },
        },
        {
          key: "description",
          value: {
            pl: "Cechę zdobywasz, gdy na każde pytanie, które jej dotyczy, odpowiesz zdecydowanie po jej stronie.",
            en: "You earn a trait when you answer every question about it firmly on its side.",
          },
        },
      ],
    },
  ];

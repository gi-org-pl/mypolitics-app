import type { OwnResultModule } from "@/types/results";

// The result modules of the quiz on sexual orientation (slug
// `orientacja-seksualna`), a quiz the API does not have yet and the mock
// serves (`quiz-bundle-orientacja-seksualna.json`): the header over the four
// orientations its effects feed as parties, its two axes, the same four
// orientations as the old site's ranking, and its one trait. Every
// identifier is made from the old site's (`toMockId`). The comment beside an
// identifier says which record it is.
export const TEMPORARY_ORIENTACJA_SEKSUALNA_RESULT_MODULES: OwnResultModule[] =
  [
    {
      id: "0143853a-267b-4673-bfe9-adbf80de60d1", // the header of the quiz on sexual orientation
      type: "header",
      position: 0,
      orientationIds: [
        "604f5094-4cb5-45b0-8006-aadca9000000",
        "604f50a0-4cb5-45b0-8006-aaddf9000000",
        "604f50a9-4cb5-45b0-8006-aadfa3000000",
        "604f50b6-4cb5-45b0-8006-aae046000000",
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
            pl: "Twoje odpowiedzi nie pasują wyraźnie do żadnej orientacji (mniej niż 50% zgodności).",
            en: "Your answers do not clearly fit any orientation (less than 50% agreement).",
          },
        },
      ],
    },
    {
      id: "05f73dde-b33a-43db-9c96-7b5bf3900df6", // its axes
      type: "multi_axis",
      position: 1,
      column: "start",
      orientationIds: [],
      axisIds: [
        "67be1054-9b15-4750-8007-92c891000000",
        "67be1054-9b15-4750-8007-92c892000000",
      ],
      copies: [
        {
          key: "title",
          value: {
            pl: "Osie",
            en: "Axes",
          },
        },
        {
          key: "description",
          value: {
            pl: "Każda oś pokazuje, do którego z dwóch biegunów bliżej jest Twoim odpowiedziom.",
            en: "Each axis shows which of its two poles your answers are closer to.",
          },
        },
      ],
    },
    {
      id: "7e9bfb60-59a6-46b7-8ef1-7fbe587b084e", // its orientations
      type: "horizontal_bar",
      position: 2,
      column: "end",
      orientationIds: [
        "604f5094-4cb5-45b0-8006-aadca9000000",
        "604f50a0-4cb5-45b0-8006-aaddf9000000",
        "604f50a9-4cb5-45b0-8006-aadfa3000000",
        "604f50b6-4cb5-45b0-8006-aae046000000",
      ],
      axisIds: [],
      config: [
        {
          key: "visibleRows",
          value: 2,
        },
      ],
      copies: [
        {
          key: "title",
          value: {
            pl: "Orientacja",
            en: "Orientation",
          },
        },
        {
          key: "description",
          value: {
            pl: "Dopasowanie Twoich odpowiedzi do poszczególnych orientacji.",
            en: "How closely your answers match each orientation.",
          },
        },
      ],
    },
    {
      id: "1ea1fcc1-8ff0-458a-9d3f-0e6cca7c9515", // its trait
      type: "traits",
      position: 3,
      column: "end",
      orientationIds: ["604f50f9-4cb5-45b0-8006-aae927000000"],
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

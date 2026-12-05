import type { OwnResultModule } from "@/types/results";

// The result modules of the philosophical quiz (slug `filozoficzny`), a
// quiz the API does not have yet and the mock serves
// (`quiz-bundle-filozoficzny.json`): the header over the fourteen schools
// at the ends of its axes, its seven axes and the schools. Every
// identifier is made from the old site's (`toMockId`). The comment beside
// an identifier says which record it is.
export const TEMPORARY_FILOZOFICZNY_RESULT_MODULES: OwnResultModule[] = [
  {
    id: "59fb4138-d02c-416d-8667-cf9c58a9e233", // the header of the philosophical quiz
    type: "header",
    position: 0,
    orientationIds: [
      "606cca5d-9e9c-4380-8006-36fb7f000000",
      "606ccaea-9e9c-4380-8006-370a32000000",
      "606ccb8f-9e9c-4380-8006-371d6d000000",
      "606ccc18-9e9c-4380-8006-37312a000000",
      "606ccc7f-9e9c-4380-8006-374539000000",
      "606ccd1e-9e9c-4380-8006-376f0d000000",
      "606ccd96-9e9c-4380-8006-3786f5000000",
      "606cd6fa-9e9c-4380-8006-38f0fb000000",
      "606cd728-9e9c-4380-8006-38f7df000000",
      "606cd744-9e9c-4380-8006-38fccc000000",
      "606cd768-9e9c-4380-8006-390128000000",
      "606cd7a5-9e9c-4380-8006-390961000000",
      "606cd7c2-9e9c-4380-8006-390d2e000000",
      "606cd7da-9e9c-4380-8006-3910f6000000",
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
          pl: "Żaden nurt nie jest wystarczająco bliski Twoim poglądom.",
          en: "No school is sufficiently close to your views.",
        },
      },
    ],
  },
  {
    id: "bc2acb7f-653a-423a-89cf-f64115849090", // its axes
    type: "multi_axis",
    position: 1,
    column: "start",
    orientationIds: [],
    axisIds: [
      "61f0591e-19f2-4a10-8008-161755000000",
      "61f0591e-19f2-4a10-8008-161756000000",
      "61f0591e-19f2-4a10-8008-161757000000",
      "61f0591e-19f2-4a10-8008-161758000000",
      "61f0591e-19f2-4a10-8008-161759000000",
      "61f0591e-19f2-4a10-8008-16175a000000",
      "61f0591e-19f2-4a10-8008-16175b000000",
    ],
    copies: [
      {
        key: "title",
        value: {
          pl: "Osie filozoficzne",
          en: "Philosophical axes",
        },
      },
      {
        key: "description",
        value: {
          pl: "Zobacz, do którego bieguna każdej osi jest Ci bliżej.",
          en: "See which pole of each axis is closer to your views.",
        },
      },
    ],
  },
  {
    id: "c495a879-9237-4403-9a4b-cb628d9c9b95", // its schools
    type: "horizontal_bar",
    position: 2,
    column: "end",
    orientationIds: [
      "606cca5d-9e9c-4380-8006-36fb7f000000",
      "606ccaea-9e9c-4380-8006-370a32000000",
      "606ccb8f-9e9c-4380-8006-371d6d000000",
      "606ccc18-9e9c-4380-8006-37312a000000",
      "606ccc7f-9e9c-4380-8006-374539000000",
      "606ccd1e-9e9c-4380-8006-376f0d000000",
      "606ccd96-9e9c-4380-8006-3786f5000000",
      "606cd6fa-9e9c-4380-8006-38f0fb000000",
      "606cd728-9e9c-4380-8006-38f7df000000",
      "606cd744-9e9c-4380-8006-38fccc000000",
      "606cd768-9e9c-4380-8006-390128000000",
      "606cd7a5-9e9c-4380-8006-390961000000",
      "606cd7c2-9e9c-4380-8006-390d2e000000",
      "606cd7da-9e9c-4380-8006-3910f6000000",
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
          pl: "Nurty filozoficzne",
          en: "Schools of philosophy",
        },
      },
      {
        key: "description",
        value: {
          pl: "Dopasowanie Twoich odpowiedzi do poszczególnych nurtów.",
          en: "How closely your answers match each school.",
        },
      },
    ],
  },
];

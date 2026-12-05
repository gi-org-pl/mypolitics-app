import type { OwnResultModule } from "@/types/results";

// The result modules of the test of masculinity (slug `test-meskosci`), a
// quiz the API does not have yet and the mock serves
// (`quiz-bundle-test-meskosci.json`): the header over the six types of
// man its effects feed, its four axes, the closest type and its seven
// traits. Every identifier is made from the old site's (`toMockId`). The
// comment beside an identifier says which record it is.
export const TEMPORARY_TEST_MESKOSCI_RESULT_MODULES: OwnResultModule[] = [
  {
    id: "20dbd6b5-f594-475d-99b3-26ba800954d7", // the header of the test of masculinity
    type: "header",
    position: 0,
    orientationIds: [
      "606b5638-9e9c-4380-8006-1cd6f1000000",
      "606b58e8-9e9c-4380-8006-1d15e7000000",
      "606b5f22-9e9c-4380-8006-1da349000000",
      "606b5f2c-9e9c-4380-8006-1da3db000000",
      "606b65c2-9e9c-4380-8006-1e2720000000",
      "606b682a-9e9c-4380-8006-1e61eb000000",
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
          pl: "Twoje odpowiedzi nie pasują wyraźnie do żadnego typu (mniej niż 50% zgodności).",
          en: "Your answers do not clearly fit any type (less than 50% agreement).",
        },
      },
    ],
  },
  {
    id: "e01eec37-792d-42be-bc69-19c437501706", // its axes
    type: "multi_axis",
    position: 1,
    column: "start",
    orientationIds: [],
    axisIds: [
      "606b9997-9e9c-4380-8006-22db92000000",
      "606b9997-9e9c-4380-8006-22db93000000",
      "606b9997-9e9c-4380-8006-22db94000000",
      "606b9997-9e9c-4380-8006-22db95000000",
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
    id: "cc7ba6b6-b323-46d8-bdd9-8e46f9507ff6", // its closest type
    type: "archetype",
    position: 2,
    column: "end",
    orientationIds: [
      "606b5638-9e9c-4380-8006-1cd6f1000000",
      "606b58e8-9e9c-4380-8006-1d15e7000000",
      "606b5f22-9e9c-4380-8006-1da349000000",
      "606b5f2c-9e9c-4380-8006-1da3db000000",
      "606b65c2-9e9c-4380-8006-1e2720000000",
      "606b682a-9e9c-4380-8006-1e61eb000000",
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
          pl: "Typy męskości",
          en: "Types of man",
        },
      },
    ],
  },
  {
    id: "1575a4f3-075d-41ae-a940-b2b6f4943e2d", // its traits
    type: "traits",
    position: 3,
    column: "end",
    orientationIds: [
      "606a424c-9e9c-4380-8006-109437000000",
      "606856e1-9e9c-4380-8006-f49aa8000000",
      "606859ac-9e9c-4380-8006-f4d946000000",
      "606851c6-9e9c-4380-8006-f447a8000000",
      "606b6e41-9e9c-4380-8006-1f1665000000",
      "606b6ecc-9e9c-4380-8006-1f2275000000",
      "606b6f7a-9e9c-4380-8006-1f2dd7000000",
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

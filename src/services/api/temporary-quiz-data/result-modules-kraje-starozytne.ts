import type { OwnResultModule } from "@/types/results";

// The result modules of the quiz on ancient states (slug
// `kraje-starozytne`), a quiz the API does not have yet and the mock serves
// (`quiz-bundle-kraje-starozytne.json`): the header over the four states,
// the four axes, the closest state and the states. Every identifier is
// made from the old site's (`toMockId`). The comment beside an identifier
// says which record it is.
export const TEMPORARY_KRAJE_STAROZYTNE_RESULT_MODULES: OwnResultModule[] = [
  {
    id: "f991a84e-52f5-4861-975d-4a566962dfbb", // the header of the quiz on ancient states
    type: "header",
    position: 0,
    orientationIds: [
      "606d88c0-9e9c-4380-8006-452c27000000",
      "606d88dc-9e9c-4380-8006-453104000000",
      "606d8876-9e9c-4380-8006-45208a000000",
      "606d88a3-9e9c-4380-8006-4525d2000000",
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
          pl: "Twoje poglądy nie są wystarczająco podobne do żadnego z państw (mniej niż 50% pewności).",
          en: "Your views are not similar enough to any of the states (less than 50% confidence).",
        },
      },
    ],
  },
  {
    id: "cfd6a992-1904-4e20-a007-383eac6308ed", // its axes
    type: "multi_axis",
    position: 1,
    column: "start",
    orientationIds: [],
    axisIds: [
      "61b3dcb6-a18e-4db0-8007-035a0c000000",
      "61b3dcb6-a18e-4db0-8007-035a0d000000",
      "61b3dcb6-a18e-4db0-8007-035a0b000000",
      "61b3dcb6-a18e-4db0-8007-035a0a000000",
    ],
    copies: [
      {
        key: "title",
        value: {
          pl: "Poglądy",
          en: "Views",
        },
      },
      {
        key: "description",
        value: {
          pl: "Oś określa, do której z dwóch postaw starożytnego świata jest Ci bliżej: do którego państwa, do polityki podbojów czy pokoju, do rozwoju wojska czy gospodarki.",
          en: "An axis shows which of two attitudes of the ancient world you are closer to: which state, a policy of conquest or of peace, building up the army or the economy.",
        },
      },
    ],
  },
  {
    id: "4331e205-63ce-4c54-8053-52e8e1d8e0b4", // its closest state
    type: "archetype",
    position: 2,
    column: "end",
    orientationIds: [
      "606d88c0-9e9c-4380-8006-452c27000000",
      "606d88dc-9e9c-4380-8006-453104000000",
      "606d8876-9e9c-4380-8006-45208a000000",
      "606d88a3-9e9c-4380-8006-4525d2000000",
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
          pl: "Państwo",
          en: "State",
        },
      },
    ],
  },
  {
    id: "8f93a090-5ad5-4566-9f3a-338d37357dcf", // its states
    type: "horizontal_bar",
    position: 3,
    column: "end",
    orientationIds: [
      "606d88c0-9e9c-4380-8006-452c27000000",
      "606d88dc-9e9c-4380-8006-453104000000",
      "606d8876-9e9c-4380-8006-45208a000000",
      "606d88a3-9e9c-4380-8006-4525d2000000",
    ],
    axisIds: [],
    config: [
      {
        key: "visibleRows",
        value: 4,
      },
    ],
    copies: [
      {
        key: "title",
        value: {
          pl: "Państwa",
          en: "States",
        },
      },
      {
        key: "description",
        value: {
          pl: "Jak bardzo Twoje poglądy pokrywają się z każdym z czterech państw starożytności.",
          en: "How closely your views match each of the four ancient states.",
        },
      },
    ],
  },
];

import type { OwnResultModule } from "@/types/results";

// The result modules of 2137values (slug `2137values`), a quiz the API does
// not have yet and the mock serves (`quiz-bundle-2137values.json`): its 21
// axes and the 42 values at their ends. The quiz names no closest
// orientation (the old site showed only its axes), so it has no header.
// Every identifier is made from the old site's (`toMockId`). The comment
// beside an identifier says which record it is.
export const TEMPORARY_2137VALUES_RESULT_MODULES: OwnResultModule[] = [
  {
    id: "65c5cebe-723e-4e47-902e-6e29b5395430", // the axes of 2137values
    type: "multi_axis",
    position: 0,
    column: "start",
    orientationIds: [],
    axisIds: [
      "64c82ed5-b775-45d0-8008-4285aa000000",
      "64c82ed5-b775-45d0-8008-4285ab000000",
      "64c82ed5-b775-45d0-8008-4285ac000000",
      "64c82ed5-b775-45d0-8008-4285ad000000",
      "64c82ed5-b775-45d0-8008-4285ae000000",
      "64c82ed5-b775-45d0-8008-4285af000000",
      "64c82ed5-b775-45d0-8008-4285b0000000",
      "64c82ed5-b775-45d0-8008-4285b1000000",
      "64c82ed5-b775-45d0-8008-4285b2000000",
      "64c82ed5-b775-45d0-8008-4285b3000000",
      "64c82ed5-b775-45d0-8008-4285b4000000",
      "64c82ed5-b775-45d0-8008-4285b5000000",
      "64c82ed5-b775-45d0-8008-4285b6000000",
      "64c82ed5-b775-45d0-8008-4285b7000000",
      "64c82ed5-b775-45d0-8008-4285b8000000",
      "64c82ed5-b775-45d0-8008-4285b9000000",
      "64c82ed5-b775-45d0-8008-4285ba000000",
      "64c82ed5-b775-45d0-8008-4285bb000000",
      "64c82ed5-b775-45d0-8008-4285bc000000",
      "64c82ed5-b775-45d0-8008-4285bd000000",
      "64c82ed5-b775-45d0-8008-4285be000000",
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
          pl: "Każda z 21 osi pokazuje Twoje stanowisko pomiędzy dwiema przeciwstawnymi wartościami politycznymi, gospodarczymi i społecznymi.",
          en: "Each of the 21 axes shows your stance between two opposing political, economic, and social values.",
        },
      },
    ],
  },
  {
    id: "d5204176-7acc-4ff3-bfc1-1cfe2791f633", // its values
    type: "horizontal_bar",
    position: 1,
    column: "end",
    orientationIds: [
      "611f7b4c-dbf2-4490-8006-202fd8000000",
      "611f7b5b-dbf2-4490-8006-20314b000000",
      "611f7b67-dbf2-4490-8006-2031a6000000",
      "611f7b88-dbf2-4490-8006-203216000000",
      "611f7b9b-dbf2-4490-8006-203249000000",
      "611f7bac-dbf2-4490-8006-20324b000000",
      "611f7bdc-dbf2-4490-8006-203394000000",
      "611f7be8-dbf2-4490-8006-203395000000",
      "611f7c13-dbf2-4490-8006-20351c000000",
      "611f7c2f-dbf2-4490-8006-20354a000000",
      "611f7c3f-dbf2-4490-8006-2035a5000000",
      "611f7c4c-dbf2-4490-8006-2036c0000000",
      "611f7c5d-dbf2-4490-8006-2037c9000000",
      "611f7c6c-dbf2-4490-8006-2037ca000000",
      "611f7cb3-dbf2-4490-8006-203892000000",
      "611f7cd2-dbf2-4490-8006-203915000000",
      "611f7ce4-dbf2-4490-8006-203971000000",
      "611f7cf9-dbf2-4490-8006-203a30000000",
      "611f7d0b-dbf2-4490-8006-203ad1000000",
      "611f7d14-dbf2-4490-8006-203ad2000000",
      "611f7d28-dbf2-4490-8006-203afb000000",
      "611f7d50-dbf2-4490-8006-203c5b000000",
      "611f7d7a-dbf2-4490-8006-203e8d000000",
      "611f7d84-dbf2-4490-8006-203e8e000000",
      "611f7d8d-dbf2-4490-8006-203f1b000000",
      "611f7d98-dbf2-4490-8006-203f1c000000",
      "611f7da4-dbf2-4490-8006-203f31000000",
      "611f7db0-dbf2-4490-8006-204112000000",
      "611f7dcb-dbf2-4490-8006-204178000000",
      "611f7dd4-dbf2-4490-8006-204241000000",
      "611f7de2-dbf2-4490-8006-204260000000",
      "611f7def-dbf2-4490-8006-2042e3000000",
      "611f7dfe-dbf2-4490-8006-20433e000000",
      "611f7e0d-dbf2-4490-8006-204394000000",
      "611f7e1d-dbf2-4490-8006-2043c7000000",
      "611f7e27-dbf2-4490-8006-204422000000",
      "611f7e3f-dbf2-4490-8006-20453b000000",
      "611f7e53-dbf2-4490-8006-2045aa000000",
      "611f7e7c-dbf2-4490-8006-2047f5000000",
      "611f7eab-dbf2-4490-8006-20488f000000",
      "611f7eff-dbf2-4490-8006-204b24000000",
      "611f7f0a-dbf2-4490-8006-204b75000000",
    ],
    axisIds: [],
    config: [
      {
        key: "visibleRows",
        value: 10,
      },
    ],
    copies: [
      {
        key: "title",
        value: {
          pl: "Dominujące wartości",
          en: "Dominant values",
        },
      },
      {
        key: "description",
        value: {
          pl: "Ranking wartości najbliższych Twoim odpowiedziom.",
          en: "The values closest to your answers, ranked.",
        },
      },
    ],
  },
];

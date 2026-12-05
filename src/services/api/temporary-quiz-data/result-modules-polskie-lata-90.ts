import type { OwnResultModule } from "@/types/results";

// The result modules of the political quiz of the 1990s in Poland (slug
// `polskie-lata-90`), a quiz the API does not have yet and the mock serves
// (`quiz-bundle-polskie-lata-90.json`): the header over the twelve parties
// of its effects, its seven axes, the parties and its five traits. Every
// identifier is made from the old site's (`toMockId`). The comment beside
// an identifier says which record it is.
export const TEMPORARY_POLSKIE_LATA_90_RESULT_MODULES: OwnResultModule[] = [
  {
    id: "5cf0f9a1-647f-4dfe-b7c1-549427641df1", // the header of the quiz of the 1990s
    type: "header",
    position: 0,
    orientationIds: [
      "604d27f7-4e81-4ee0-8006-4fc828000000",
      "604d2814-4e81-4ee0-8006-4fc959000000",
      "604d2856-4e81-4ee0-8006-4fd102000000",
      "604d2884-4e81-4ee0-8006-4fd45e000000",
      "604d289c-4e81-4ee0-8006-4fd714000000",
      "604d28d5-4e81-4ee0-8006-4fdb43000000",
      "604d2907-4e81-4ee0-8006-4fdeac000000",
      "604d292d-4e81-4ee0-8006-4fe407000000",
      "60511c24-4cb5-45b0-8006-c4cef7000000",
      "6064a512-23ca-44f0-8006-063359000000",
      "6064a577-23ca-44f0-8006-063c86000000",
      "6064a65d-23ca-44f0-8006-0658ee000000",
    ],
    axisIds: [],
  },
  {
    id: "5c1c71e1-34bb-43a0-9ef5-7f2c01d8d5bf", // its axes
    type: "multi_axis",
    position: 1,
    column: "start",
    orientationIds: [],
    axisIds: [
      "60819a2b-16c8-4790-8006-3a3233000000",
      "60819a2b-16c8-4790-8006-3a3234000000",
      "60819a2b-16c8-4790-8006-3a3235000000",
      "60819a2b-16c8-4790-8006-3a3236000000",
      "60819a2b-16c8-4790-8006-3a3237000000",
      "60819a2b-16c8-4790-8006-3a3238000000",
      "60819a2b-16c8-4790-8006-3a3239000000",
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
          pl: "Osie pokazują Twoją bliskość do ideologii i sporów politycznych charakterystycznych dla Polski lat 90.",
          en: "The axes show how close you are to the ideologies and political disputes characteristic of Poland in the 1990s.",
        },
      },
    ],
  },
  {
    id: "ab5a38e8-d922-44d2-b62b-dbc429ca3c57", // its parties
    type: "horizontal_bar",
    position: 2,
    column: "end",
    orientationIds: [
      "604d27f7-4e81-4ee0-8006-4fc828000000",
      "604d2814-4e81-4ee0-8006-4fc959000000",
      "604d2856-4e81-4ee0-8006-4fd102000000",
      "604d2884-4e81-4ee0-8006-4fd45e000000",
      "604d289c-4e81-4ee0-8006-4fd714000000",
      "604d28d5-4e81-4ee0-8006-4fdb43000000",
      "604d2907-4e81-4ee0-8006-4fdeac000000",
      "604d292d-4e81-4ee0-8006-4fe407000000",
      "60511c24-4cb5-45b0-8006-c4cef7000000",
      "6064a512-23ca-44f0-8006-063359000000",
      "6064a577-23ca-44f0-8006-063c86000000",
      "6064a65d-23ca-44f0-8006-0658ee000000",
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
          pl: "Partie",
          en: "Parties",
        },
      },
      {
        key: "description",
        value: {
          pl: "Zobacz, jak bardzo Twoje poglądy pokrywają się z partiami polskiej polityki lat 90.",
          en: "See how closely your views match the parties of Polish politics in the 1990s.",
        },
      },
    ],
  },
  {
    id: "64c24883-130c-4f2a-a008-f0b832632482", // its traits
    type: "traits",
    position: 3,
    column: "end",
    orientationIds: [
      "604d2ef3-4e81-4ee0-8006-50772e000000",
      "604d3ba8-4cb5-45b0-8006-8e4139000000",
      "604d54ce-4cb5-45b0-8006-8fd19a000000",
      "604dd9db-4cb5-45b0-8006-925048000000",
      "604d564b-4cb5-45b0-8006-8fe605000000",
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
    ],
  },
];

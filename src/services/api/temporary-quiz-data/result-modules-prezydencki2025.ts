import type { OwnResultModule } from "@/types/results";

// The result modules of the presidential quiz (slug `prezydencki2025`), as
// the result page of the old site showed them: the header with the link to
// the programme of the closest candidate, saying that nobody is close below a
// partial match; then the candidates, the presidential identity and the
// candidates by category. Every identifier points at the survey
// `270f6c12-6551-4661-bfcf-52635a703928`, the latest of the quiz on
// 2026-10-13. The comment beside an identifier says which record it is.
export const TEMPORARY_PREZYDENCKI2025_RESULT_MODULES: OwnResultModule[] = [
  {
    id: "1046adae-2298-4fa2-a20c-023b67fc1e23", // the header of the presidential quiz
    type: "header",
    position: 0,
    orientationIds: [
      "50208528-a7de-4d9a-ba99-529ad8b85776",
      "565946a2-6622-4fb6-8eee-196408544e9a",
      "2f6058b0-ec60-435f-aa9a-31bfac23f586",
      "041b4896-272f-48fe-9def-c174756819d4",
      "761060bd-3e76-4ec5-80f4-30114cad8d0a",
      "a20ecba3-a899-41c8-87f5-1ca60996d763",
      "8eba6169-c6de-41d7-bcf2-1c9be62bafea",
      "a837818f-df74-4156-a370-44e01d98a3cf",
      "beedd58a-3d5d-4e4c-acc2-2c564d196fa0",
      "848ae1af-a051-41f8-949b-b8c587726216",
      "d7e8404f-25f1-460e-a37c-f58aa3aab2a8",
      "538434a9-dfed-4680-be7d-01eadfcb27fe",
      "176a1292-3630-4d2d-ae5f-f703de6dff51",
    ],
    axisIds: [],
    copies: [
      {
        key: "label.link",
        value: {
          pl: "Program",
          en: "Programme",
        },
      },
    ],
  },
  {
    id: "26585cf4-cfb5-4755-b6f6-f997764b60c5", // its candidates
    type: "horizontal_bar",
    position: 1,
    column: "start",
    orientationIds: [
      "50208528-a7de-4d9a-ba99-529ad8b85776",
      "565946a2-6622-4fb6-8eee-196408544e9a",
      "2f6058b0-ec60-435f-aa9a-31bfac23f586",
      "041b4896-272f-48fe-9def-c174756819d4",
      "761060bd-3e76-4ec5-80f4-30114cad8d0a",
      "a20ecba3-a899-41c8-87f5-1ca60996d763",
      "8eba6169-c6de-41d7-bcf2-1c9be62bafea",
      "a837818f-df74-4156-a370-44e01d98a3cf",
      "beedd58a-3d5d-4e4c-acc2-2c564d196fa0",
      "848ae1af-a051-41f8-949b-b8c587726216",
      "d7e8404f-25f1-460e-a37c-f58aa3aab2a8",
      "538434a9-dfed-4680-be7d-01eadfcb27fe",
      "176a1292-3630-4d2d-ae5f-f703de6dff51",
    ],
    axisIds: [],
    config: [
      {
        key: "visibleRows",
        value: 13,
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
    id: "a9fabbef-3b68-4121-ac03-174016fd849a", // its presidential identity
    type: "archetype",
    position: 2,
    column: "end",
    orientationIds: [
      "1f412f57-341b-42c5-a2cd-bfcc9a1bb420",
      "6f24ac8d-6ef8-427f-8fda-67c073eb6f39",
      "d928f20a-6003-40af-a329-e15e8c69483e",
      "0422c15e-5de5-424a-b024-ba5525403581",
      "8eaec33a-c2ac-4422-8933-a46cdc7eef2d",
      "f1c4f09c-e7bc-45e0-b9d6-b7bc5309eec5",
      "37b2a278-a43e-46ca-ba5b-52ef26b6da8d",
      "ba7240c9-3c0b-44cd-a941-45a93d1a6665",
      "c28e9896-ff92-4881-a650-0e7f828ec381",
      "a309edcc-327c-40ae-8ce7-a7528619a3c1",
    ],
    axisIds: [],
    copies: [
      {
        key: "title",
        value: {
          pl: "Prezydent",
          en: "President",
        },
      },
    ],
  },
  {
    id: "31a5619f-c941-4802-ac9b-4a477f5a2a90", // its candidates by category
    type: "horizontal_bar",
    position: 3,
    column: "end",
    orientationIds: [
      "50208528-a7de-4d9a-ba99-529ad8b85776",
      "565946a2-6622-4fb6-8eee-196408544e9a",
      "2f6058b0-ec60-435f-aa9a-31bfac23f586",
      "041b4896-272f-48fe-9def-c174756819d4",
      "761060bd-3e76-4ec5-80f4-30114cad8d0a",
      "a20ecba3-a899-41c8-87f5-1ca60996d763",
      "8eba6169-c6de-41d7-bcf2-1c9be62bafea",
      "a837818f-df74-4156-a370-44e01d98a3cf",
      "beedd58a-3d5d-4e4c-acc2-2c564d196fa0",
      "848ae1af-a051-41f8-949b-b8c587726216",
      "d7e8404f-25f1-460e-a37c-f58aa3aab2a8",
      "538434a9-dfed-4680-be7d-01eadfcb27fe",
      "176a1292-3630-4d2d-ae5f-f703de6dff51",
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

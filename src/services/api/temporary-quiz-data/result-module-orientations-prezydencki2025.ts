import type { QuizOrientation } from "@/types/orientation";

// The orientations the list of the presidential quiz points at
// (`result-modules-prezydencki2025.ts`), by their identifier in the survey of
// the list: the type and the name each has in every version of the quiz. The
// earlier versions have the same orientations under identifiers of their own.
export const TEMPORARY_PREZYDENCKI2025_RESULT_MODULE_ORIENTATIONS: Record<
  string,
  Pick<QuizOrientation, "type" | "name">
> = {
  "50208528-a7de-4d9a-ba99-529ad8b85776": {
    type: "party",
    name: "Maciej Maciak",
  },
  "565946a2-6622-4fb6-8eee-196408544e9a": {
    type: "party",
    name: "Artur Bartoszewicz",
  },
  "2f6058b0-ec60-435f-aa9a-31bfac23f586": {
    type: "party",
    name: "Joanna Senyszyn",
  },
  "041b4896-272f-48fe-9def-c174756819d4": {
    type: "party",
    name: "Rafał Trzaskowski",
  },
  "761060bd-3e76-4ec5-80f4-30114cad8d0a": {
    type: "party",
    name: "Magdalena Biejat",
  },
  "a20ecba3-a899-41c8-87f5-1ca60996d763": {
    type: "party",
    name: "Karol Nawrocki",
  },
  "8eba6169-c6de-41d7-bcf2-1c9be62bafea": {
    type: "party",
    name: "Sławomir Mentzen",
  },
  "a837818f-df74-4156-a370-44e01d98a3cf": {
    type: "party",
    name: "Adrian Zandberg",
  },
  "beedd58a-3d5d-4e4c-acc2-2c564d196fa0": {
    type: "party",
    name: "Szymon Hołownia",
  },
  "848ae1af-a051-41f8-949b-b8c587726216": {
    type: "party",
    name: "Marek Jakubiak",
  },
  "d7e8404f-25f1-460e-a37c-f58aa3aab2a8": {
    type: "party",
    name: "Grzegorz Braun",
  },
  "538434a9-dfed-4680-be7d-01eadfcb27fe": {
    type: "party",
    name: "Krzysztof Stanowski",
  },
  "176a1292-3630-4d2d-ae5f-f703de6dff51": { type: "party", name: "Marek Woch" },
  "1f412f57-341b-42c5-a2cd-bfcc9a1bb420": {
    type: "identity",
    name: "Rewolucyjny lewicowiec",
  },
  "6f24ac8d-6ef8-427f-8fda-67c073eb6f39": {
    type: "identity",
    name: "Progresywny socjaldemokrata",
  },
  "d928f20a-6003-40af-a329-e15e8c69483e": {
    type: "identity",
    name: "Nowoczesny lider",
  },
  "0422c15e-5de5-424a-b024-ba5525403581": {
    type: "identity",
    name: "Społeczny patriota",
  },
  "8eaec33a-c2ac-4422-8933-a46cdc7eef2d": {
    type: "identity",
    name: "Liberalny demokrata",
  },
  "f1c4f09c-e7bc-45e0-b9d6-b7bc5309eec5": {
    type: "identity",
    name: "Narodowy wolnościowiec",
  },
  "37b2a278-a43e-46ca-ba5b-52ef26b6da8d": {
    type: "identity",
    name: "Patriotyczny liberał",
  },
  "ba7240c9-3c0b-44cd-a941-45a93d1a6665": {
    type: "identity",
    name: "Trybun ludowy",
  },
  "c28e9896-ff92-4881-a650-0e7f828ec381": {
    type: "identity",
    name: "Konserwatywny państwowiec",
  },
  "a309edcc-327c-40ae-8ce7-a7528619a3c1": {
    type: "identity",
    name: "Narodowy tradycjonalista",
  },
};

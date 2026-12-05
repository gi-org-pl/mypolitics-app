// The two quizzes the app keeps a list of result modules for: the identifier
// of the survey, and the identifiers of every orientation and every axis it
// has, as sent by GET https://api.mypolitics.pl/api/v1/survey/{surveyId}?lang=pl
// on 2026-10-13, in the order of the API. Cut from the replies by a script:
// the identifiers only, nothing else of a quiz.
export const IDENTITY_SURVEY_ID = "60beb898-a4e4-4160-88c4-07a9931ab499";
export const PRESIDENTIAL_SURVEY_ID = "270f6c12-6551-4661-bfcf-52635a703928";

// The slugs the lists are kept by, and the projects of the two quizzes.
export const IDENTITY_SLUG = "mypolitics";
export const PRESIDENTIAL_SLUG = "prezydencki2025";
export const IDENTITY_PROJECT_ID = "5ab50822-e95e-4c7c-a1d6-14aceb68f108";
export const PRESIDENTIAL_PROJECT_ID = "69ef6c38-7292-4096-a9ef-a58e682dbfde";

// The identifiers of the records of the app's own lists, by what each record
// is: a test names a record, and does not repeat its identifier.
export const OWN_RECORD_IDS = {
  identityHeader: "e7a3dbe2-b263-444a-b686-f7c801c17879",
  identityArchetype: "b9f37f04-1b35-4423-ba31-90d523a09664",
  identityIdeologies: "34247794-ee0f-451b-9e48-b8685067c8de",
  identityCompass: "9ada868c-90a5-42e1-a12a-b1f4ecd3150b",
  identityParties: "2c5ba77b-959e-421a-8079-edf2d948a01c",
  presidentialHeader: "1046adae-2298-4fa2-a20c-023b67fc1e23",
  presidentialCandidates: "26585cf4-cfb5-4755-b6f6-f997764b60c5",
  presidentialIdentity: "a9fabbef-3b68-4121-ac03-174016fd849a",
  presidentialCategories: "31a5619f-c941-4802-ac9b-4a477f5a2a90",
} as const;

export const LIVE_QUIZ_IDS: Record<
  string,
  { orientationIds: string[]; axisIds: string[] }
> = {
  [IDENTITY_SLUG]: {
    orientationIds: [
      "cb5e42d2-f2b6-4725-9cbb-21ab7fef818c",
      "756d7fd2-0bb3-414d-b3c6-9dd639b3a257",
      "0654e995-7860-44b2-8476-430fdb7bec1a",
      "5add8aaa-9589-4c63-b5a8-24b5d8141f75",
      "4daf4e78-cdf8-4b59-b369-040c645ef121",
      "a3356612-5554-4510-a867-71b03bc63980",
      "c00d6c51-7ab2-450d-b779-8a01ab269965",
      "4f912cfe-9eb5-44e2-ad28-ad8b362d9eea",
      "d5550886-3520-48af-8417-094c2c708421",
      "2fa32762-cd7b-4e48-8683-6c0590379ed8",
      "7695e5c8-146b-4929-94c6-aa35f752a41d",
      "fbf1f664-c0f4-401f-bf1d-2f8fedd36dd2",
      "67df60c3-0da7-4e8f-9514-32091614fe12",
      "91128c5d-127b-401c-871d-c61fcc29f952",
      "756343e2-c0ec-4537-a008-33fc5d11f956",
      "e1910ced-8d65-4568-8083-476cba24c52e",
      "3b04dacf-b0d6-4a82-9f08-20ac80ebfc3f",
      "3c05e3fa-84c6-4fb6-9525-f8c7abeef2bb",
      "b92b8298-cf06-4cd3-8e18-207f811ad697",
      "a8016c76-3e01-4095-ac4b-c560321c4d59",
      "1ec6ccb6-1338-450a-a0d5-f4d6fe25baa2",
      "c83a864f-0896-4d5a-b6e5-2ab0b227e5a3",
      "8e84fb2e-e4ac-45b4-baf7-4d4cfa5bcb8d",
      "2c997384-6331-4d55-adf3-054261647625",
      "b7bb725e-74fc-48fb-ada9-1bb238c77280",
      "0eed54fe-d1c3-431b-9ba8-b117d924411d",
      "5df67347-1f24-4054-ac44-58fbefefe140",
      "eb249317-b526-4ea3-82c6-bb6739d8eb4d",
      "2349790d-d5c0-4538-8ae2-fffeed0bbee4",
      "f65ef649-dfe8-438f-a6fe-bec7800ac021",
      "428d14d3-d251-444d-abd1-a6527b6edb7a",
      "e5e53d87-91b6-49ac-9cfb-e609aa357968",
      "416cd027-2a4b-41da-b122-ea478ffcb2a3",
      "2254acd5-94cf-4868-a3a5-c438579a77d2",
      "fa5274b9-3b9f-4d54-a07f-fe96bb65b2a9",
      "cd7c4031-81a4-4a93-aa04-a66651f10b8a",
      "6a2f8e53-1573-4257-b0eb-1806e3fe137a",
      "2d2b6c42-a704-4276-b88a-53b8f712456d",
      "2cd6fdd2-4144-4eb9-873e-ef6316b8f9c2",
      "044d38fe-a589-4240-9f66-1ae728f757a4",
      "6a890e5e-7137-4e8c-a7ba-a140b639d71e",
      "09d0f391-236c-4de2-860a-d86b023214b3",
      "9d67d502-a832-489e-aa5d-af8ef69b72aa",
      "f108a0b0-1ac7-4111-88cb-a4bbfe7f059b",
      "99681a0e-6851-4967-8fcc-cf77ac4717a5",
      "14fc7ded-e9c0-447c-aa18-380d7241be00",
      "5f733105-050f-4d65-8d1c-5f387212ea0b",
      "296019ab-8963-4590-896e-51426517d11b",
      "90e1762d-9e22-4f32-8130-e7828595ea1f",
      "6f1cb5a4-232a-41b5-a848-f2329406d12d",
      "59d45ff8-6e4c-47b8-895e-1846a2d0fe94",
      "322b9b00-b131-4d8b-9eb5-c38ba552dc93",
      "4cf08882-e9f9-4f5d-a27c-eac3f24e3a77",
      "8625fa1f-e39e-4183-8a37-5d78fa6c3c85",
      "4a1c3bef-42fc-49d2-b8c7-279a446aa9e3",
      "a6ef4109-7141-4b0b-9924-b87a700d90b5",
      "2e46f89d-913e-4d82-85a6-70a8c25902f5",
      "010a5a3d-0729-4315-b231-c9dd081d0d55",
    ],
    axisIds: [
      "94e03d6a-562a-4f7f-ba67-01a1ac41effa",
      "c1ffca92-311c-4f09-b41e-81f5961198e4",
      "21103775-2988-41a6-97e8-d6e955d915d6",
      "841d9884-aedd-48ad-ac5b-bc59109efcc9",
      "34986b5c-5f60-407e-86e1-537b70a133da",
      "8994da07-5c80-475f-9aca-cff8b519a1a2",
      "400ac069-425a-42dd-838f-083adef98f2b",
      "c4b9c12a-96e5-4b8a-88ea-0a0b262b13d0",
      "fe9a1d36-e127-4aee-bd88-a5638415ecc2",
      "32460d47-dca9-4029-baa7-ad3c45740680",
      "10e3dd16-08a4-45de-90af-2a1dcda7177b",
      "25233c46-e0d3-4288-ac4f-bae8b9dcda8f",
      "99ac7fae-050b-4847-91f9-fb2e7d83ff72",
      "5bee0f10-a7d2-43ee-a731-384c2e68067a",
      "5b50de95-3b38-414f-aa17-f2e1dc88bac8",
      "6c2611c8-2989-48a9-ab9f-dbf45dbb3496",
      "8bd5f826-1aed-409b-8a6e-da4a76189c03",
      "092ea01d-2d31-4ee2-ae30-deffa1c7c096",
    ],
  },
  [PRESIDENTIAL_SLUG]: {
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
  },
};

// The four electoral quizzes the mock serves (`TEMPORARY_MOCKED_QUIZZES`): the
// identifiers of every orientation and every axis of each, cut from its
// upload bundle (`src/constants/quiz-mock-<slug>.json`), in its order. A test
// keeps them equal to the bundles.
export const MOCKED_QUIZ_IDS: Record<
  string,
  { orientationIds: string[]; axisIds: string[] }
> = {
  "wyborczy-2023": {
    orientationIds: [
      "64ff9f1d-2a4d-4d20-8007-77669a000000",
      "64ff9f23-2a4d-4d20-8007-7766e2000000",
      "64ff9f2d-2a4d-4d20-8007-7766e7000000",
      "64ff9f33-2a4d-4d20-8007-7766e9000000",
      "64ff9f39-2a4d-4d20-8007-7766ed000000",
      "64ff9f53-2a4d-4d20-8007-7766f7000000",
      "64ff9f5e-2a4d-4d20-8007-7766fd000000",
      "65009e16-2a4d-4d20-8007-8358a5000000",
      "65009e32-2a4d-4d20-8007-835b8d000000",
      "65009e39-2a4d-4d20-8007-835bf9000000",
      "6500a923-2a4d-4d20-8007-849c77000000",
      "6500a929-2a4d-4d20-8007-849c9b000000",
      "6500a92d-2a4d-4d20-8007-849f61000000",
      "64ffa0f9-2a4d-4d20-8007-7769a7000000",
      "64ffa101-2a4d-4d20-8007-7769e6000000",
      "64ffa105-2a4d-4d20-8007-7769e8000000",
      "64ffa109-2a4d-4d20-8007-7769eb000000",
      "64ffa113-2a4d-4d20-8007-7769ee000000",
      "651c4794-7ccf-4d00-8008-324aca000000",
    ],
    axisIds: [
      "e9832aa8-30ef-4f7e-8c34-441ffe14ba8c",
      "d29dfd41-2750-441a-adbb-dd9ef95525f2",
      "cda599d2-6738-46f3-b1c2-dd707e49f6e8",
    ],
  },
  "warszawski-radar-wyborczy": {
    orientationIds: [
      "6604a66a-7ccf-4d00-8008-165904000000",
      "6604a675-7ccf-4d00-8008-165908000000",
      "6604a67d-7ccf-4d00-8008-16590b000000",
      "6604a683-7ccf-4d00-8008-165971000000",
      "6604a690-7ccf-4d00-8008-16598b000000",
      "6604c2a8-7ccf-4d00-8008-16852f000000",
      "6604c2ad-7ccf-4d00-8008-168530000000",
      "6604c2b4-7ccf-4d00-8008-168531000000",
      "6604c2ba-7ccf-4d00-8008-168532000000",
      "6604c2c1-7ccf-4d00-8008-168533000000",
      "6604c3f3-7ccf-4d00-8008-168668000000",
      "6604cbcd-7ccf-4d00-8008-1688b2000000",
    ],
    axisIds: [],
  },
  "eurowyborczy-2024": {
    orientationIds: [
      "664b9ebc-21aa-4a90-8007-ed7c2d000000",
      "664b9ec0-21aa-4a90-8007-ed7c2e000000",
      "664b9ecb-21aa-4a90-8007-ed7c30000000",
      "664b9ed3-21aa-4a90-8007-ed7c33000000",
      "664b9ee0-21aa-4a90-8007-ed7c34000000",
      "664b9ea1-21aa-4a90-8007-ed7c14000000",
      "664b9ea5-21aa-4a90-8007-ed7c15000000",
      "664b9ea9-21aa-4a90-8007-ed7c16000000",
      "664b9ead-21aa-4a90-8007-ed7c2a000000",
      "664b9eb1-21aa-4a90-8007-ed7c2c000000",
      "664fcaca-21aa-4a90-8007-f8edf6000000",
      "664fcb8c-21aa-4a90-8007-f8ee66000000",
    ],
    axisIds: [
      "691a07b4-78b0-47f0-8007-1caf12000000",
      "8fb2fc66-4c93-4bbb-9ff1-d5a8b4a7b743",
    ],
  },
  "polityka-usa": {
    orientationIds: [
      "604d5e9c-4cb5-45b0-8006-902d03000000",
      "604d5eb8-4cb5-45b0-8006-902d6b000000",
      "604d5f1a-4cb5-45b0-8006-90304f000000",
      "604d5f2c-4cb5-45b0-8006-9030ea000000",
      "604d5fad-4cb5-45b0-8006-9033cc000000",
      "604d5fc2-4cb5-45b0-8006-903504000000",
      "604d64e0-4cb5-45b0-8006-9056dc000000",
      "604d6500-4cb5-45b0-8006-905822000000",
      "604d6558-4cb5-45b0-8006-905b5a000000",
      "604d5de6-4cb5-45b0-8006-9029d8000000",
      "604d5f58-4cb5-45b0-8006-903223000000",
    ],
    axisIds: [
      "6127da62-dbf2-4490-8006-703603000000",
      "6127da62-dbf2-4490-8006-703604000000",
      "6127da62-dbf2-4490-8006-703605000000",
    ],
  },
};

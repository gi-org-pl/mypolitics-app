// The orientations of the two earlier versions of the presidential quiz, as
// sent by GET https://api.mypolitics.pl/api/v1/survey/{surveyId}?lang=pl on
// 2026-12-23, by the identifier of the survey and in the order of the API. Cut
// by a script to what tells an orientation: its identifier, type and name (the
// name of a candidate is packed as JSON, with the rest of the pack left out).
export const EARLIER_PRESIDENTIAL_ORIENTATIONS: Record<
  string,
  { id: string; type: string; generalName: string }[]
> = {
  "35127907-91bb-473c-9ff7-bb1c3ccd1a0b": [
    {
      id: "4f23e137-fa38-43d3-8c49-dc20d53151a0",
      type: "PARTY",
      generalName: '{"name": "Maciej Maciak"}',
    },
    {
      id: "87b63d34-dba4-445e-b1e1-11ff63d6091c",
      type: "PARTY",
      generalName: '{"name": "Marek Woch"}',
    },
    {
      id: "1f6c4f18-11ac-4ea3-a73e-2c97a48329ae",
      type: "PARTY",
      generalName: '{"name": "Artur Bartoszewicz"}',
    },
    {
      id: "2db3f373-2152-4ae5-86d4-2589d2846a56",
      type: "PARTY",
      generalName: '{"name": "Joanna Senyszyn"}',
    },
    {
      id: "1af0ea1b-1bb3-4e75-8e2c-1cb008906bef",
      type: "PARTY",
      generalName: '{"name": "Rafał Trzaskowski"}',
    },
    {
      id: "fc90776f-309f-4689-bb1d-9950b6917f1e",
      type: "PARTY",
      generalName: '{"name": "Magdalena Biejat"}',
    },
    {
      id: "16024955-db4c-4f85-aa6a-ae6d19a5d553",
      type: "PARTY",
      generalName: '{"name": "Karol Nawrocki"}',
    },
    {
      id: "10fcc0dc-16b9-4a6b-806b-1d2a0218e1da",
      type: "PARTY",
      generalName: '{"name": "Sławomir Mentzen"}',
    },
    {
      id: "2ef9e291-a112-4936-a01d-eb62f85b28d3",
      type: "PARTY",
      generalName: '{"name": "Adrian Zandberg"}',
    },
    {
      id: "270e400b-62f2-4939-88cc-800ca638a732",
      type: "PARTY",
      generalName: '{"name": "Szymon Hołownia"}',
    },
    {
      id: "dcdb9f61-3347-4b58-9809-f44f6ead9ade",
      type: "PARTY",
      generalName: '{"name": "Marek Jakubiak"}',
    },
    {
      id: "43106ecb-4c1c-48b4-931f-14b58e3f91aa",
      type: "PARTY",
      generalName: '{"name": "Grzegorz Braun"}',
    },
    {
      id: "d9584b34-8fb8-4b86-aea0-40328921a390",
      type: "PARTY",
      generalName: '{"name": "Krzysztof Stanowski"}',
    },
    {
      id: "21cf077a-1196-4915-995e-8224cafc3921",
      type: "IDENTITY",
      generalName: "Rewolucyjny lewicowiec",
    },
    {
      id: "30d6ba12-de61-4f76-9164-a13f9aad664a",
      type: "IDENTITY",
      generalName: "Progresywny socjaldemokrata",
    },
    {
      id: "d382c3d5-c321-4934-b315-0597d92c1f9f",
      type: "IDENTITY",
      generalName: "Nowoczesny lider",
    },
    {
      id: "419be578-3a62-41a4-a7d9-ce0dfe403382",
      type: "IDENTITY",
      generalName: "Społeczny patriota",
    },
    {
      id: "94a30c86-dd1a-4571-bbe6-cc330b307677",
      type: "IDENTITY",
      generalName: "Liberalny demokrata",
    },
    {
      id: "f14aa4b5-aa68-4570-894d-996a6fee8487",
      type: "IDENTITY",
      generalName: "Narodowy wolnościowiec",
    },
    {
      id: "a9796f84-ebf6-477e-9c3f-f368b7add5f4",
      type: "IDENTITY",
      generalName: "Patriotyczny liberał",
    },
    {
      id: "8eab7fba-1caa-400f-a9a1-1bb96a0e62e6",
      type: "IDENTITY",
      generalName: "Trybun ludowy",
    },
    {
      id: "be2d167f-010f-4415-8d50-b44dbe74b8bb",
      type: "IDENTITY",
      generalName: "Konserwatywny państwowiec",
    },
    {
      id: "506786d4-1f69-4ee2-be3d-bd83255b2d3e",
      type: "IDENTITY",
      generalName: "Narodowy tradycjonalista",
    },
  ],
  "d1c3c00b-98eb-4072-8944-07349d2a6b94": [
    {
      id: "77ad4641-978c-4493-bc86-eb81b84126f7",
      type: "PARTY",
      generalName: '{"name": "Sławomir Mentzen"}',
    },
    {
      id: "c721e09a-9c1c-4a67-865b-083c79a9ac6f",
      type: "PARTY",
      generalName: '{"name": "Adrian Zandberg"}',
    },
    {
      id: "0fff9650-7570-4aba-b3d5-4a07937a6dfa",
      type: "PARTY",
      generalName: '{"name": "Rafał Trzaskowski"}',
    },
    {
      id: "da131a21-1e20-4b1c-bada-ceaebe5a62b3",
      type: "PARTY",
      generalName: '{"name": "Magdalena Biejat"}',
    },
    {
      id: "7f93fba8-fe9d-420a-91c9-493d38b6bdfd",
      type: "PARTY",
      generalName: '{"name": "Karol Nawrocki"}',
    },
    {
      id: "056bbe5f-ffcd-4018-a01c-d4fb8ae4ff8d",
      type: "PARTY",
      generalName: '{"name": "Szymon Hołownia"}',
    },
    {
      id: "c7aa7ef8-04bc-4eb2-8dd4-533affa461ed",
      type: "PARTY",
      generalName: '{"name": "Marek Jakubiak"}',
    },
    {
      id: "31d88edd-134d-4274-8b7e-b3e39a81d014",
      type: "PARTY",
      generalName: '{"name": "Grzegorz Braun"}',
    },
    {
      id: "def01347-ace2-4a94-954d-01aa98beb293",
      type: "PARTY",
      generalName: '{"name": "Krzysztof Stanowski"}',
    },
    {
      id: "8f860d55-9bba-4c72-a44d-e9f8002dafb9",
      type: "PARTY",
      generalName: '{"name": "Artur Bartoszewicz"}',
    },
    {
      id: "db9180fa-1b54-47da-a9cb-3b670ec4129d",
      type: "PARTY",
      generalName: '{"name": "Joanna Senyszyn"}',
    },
    {
      id: "1c7f967d-4e94-4f89-8aa6-722a107b4d8d",
      type: "PARTY",
      generalName: '{"name": "Maciej Maciak"}',
    },
    {
      id: "493fd00a-c002-44cf-a32b-afec5157ff31",
      type: "PARTY",
      generalName: '{"name": "Marek Woch"}',
    },
    {
      id: "5a61f64c-9658-4555-a322-1963713593ad",
      type: "IDENTITY",
      generalName: "Rewolucyjny lewicowiec",
    },
    {
      id: "39ed73c2-63c6-4555-a4e1-0c6f1e93a54d",
      type: "IDENTITY",
      generalName: "Progresywny socjaldemokrata",
    },
    {
      id: "70176cc9-d476-43a7-a531-a252d8400b2c",
      type: "IDENTITY",
      generalName: "Nowoczesny lider",
    },
    {
      id: "308baf08-822f-4d11-a9cd-396bd8b9bac0",
      type: "IDENTITY",
      generalName: "Społeczny patriota",
    },
    {
      id: "fafc3c73-78fe-44c3-a5cc-5831fdba833f",
      type: "IDENTITY",
      generalName: "Liberalny demokrata",
    },
    {
      id: "52e8b382-a143-4c5c-8bbb-7059bc789022",
      type: "IDENTITY",
      generalName: "Narodowy wolnościowiec",
    },
    {
      id: "836a42b5-0d26-4bd9-8a9f-b657d732191e",
      type: "IDENTITY",
      generalName: "Patriotyczny liberał",
    },
    {
      id: "90fcc60f-2690-4461-8753-aca6133503e7",
      type: "IDENTITY",
      generalName: "Trybun ludowy",
    },
    {
      id: "c1d8b417-a688-4bc9-bfd5-d2154e3992a1",
      type: "IDENTITY",
      generalName: "Konserwatywny państwowiec",
    },
    {
      id: "fb17109e-61a7-4def-92d1-602ba716f678",
      type: "IDENTITY",
      generalName: "Narodowy tradycjonalista",
    },
  ],
};

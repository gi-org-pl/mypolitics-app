// The keys of the query of an address. Everything in an address is English -
// path segments, keys, values and anchors - so a key is named here once and
// read from here. A test of this file fails on a key that is not in the
// English dictionary of the test.
//
// Kept free of macros: the configuration of the build reads the addresses.
export const QUERY_PARAMS = {
  // The filters of a quiz list.
  quizSearch: "q",
  quizResultKinds: "result",
  quizTopics: "topic",
  quizLengths: "length",
  quizSort: "sort",
  // What earlier versions of the quiz lists kept in the address: the tab and
  // the answers of the quiz finder. Links with them were shared, so they are
  // still read, never written (`renameLegacyQuizParams`).
  quizCategory: "category",
  quizFinder: "finder",
  // The moderation panel's quiz list.
  adminStatus: "status",
  adminTopic: "topic",
  adminSearch: "q",
  adminPage: "page",
  adminMark: "mark",
  adminType: "type",
  adminGap: "missing",
  adminSort: "sort",
} as const;

// The keys of earlier versions, still read from links that were shared, and
// the key that replaced each. They are the one place a non-English key may
// stay; `renameLegacyParams` moves them to the new key in the address.
export const LEGACY_QUERY_PARAMS: Record<string, string> = {
  kategoria: QUERY_PARAMS.quizCategory,
  wynik: QUERY_PARAMS.quizResultKinds,
  temat: QUERY_PARAMS.quizTopics,
  dlugosc: QUERY_PARAMS.quizLengths,
  porownaj: "compare",
};

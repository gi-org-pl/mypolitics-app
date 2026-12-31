// How many times each quiz was filled in on the old site, by the slug of the
// quiz here: the counters of mypolitics.pl, read on 2026-12-31. The API has
// none of these fills, so the two are added (`getTotalTakers`). A quiz the
// old site already ran on the API (`qt-2025`, `prezydencki2025`) has no
// entry: its fills would count twice.
//
// The old site still counts. Until it is switched off, read it again with
// `node scripts/refresh-legacy-takers.mjs --write`, which rewrites this file.
export const LEGACY_QUIZ_TAKERS: Readonly<Record<string, number>> = {
  "wyborczy-2023": 749_209,
  "test-na-orientacje-seksualna": 461_352,
  "eurowyborczy-2024": 132_837,
  "test-filozoficzny": 97_348,
  "600-pytan": 79_848,
  "preferencje-muzyczne": 59_933,
  "test-polityczny-lat-90": 57_560,
  "test-meskosci": 49_672,
  "2137values": 42_044,
  "warszawski-radar-wyborczy": 35_209,
  "kraje-starozytne": 20_582,
  "polityka-usa-2022": 9745,
};

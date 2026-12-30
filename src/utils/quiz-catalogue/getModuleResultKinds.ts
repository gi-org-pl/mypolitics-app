import type { QuizOrientation } from "@/types/orientation";
import type { QuizResultKind } from "@/types/quiz-catalogue";
import type { ResultModule } from "@/types/results";

const KINDS_IN_ORDER: readonly QuizResultKind[] = [
  "identity",
  "ideology",
  "party",
  "candidate",
];

// What a title of a module says its orientations are, by the words it names
// them with. The titles are the author's own and the filter's set is closed,
// so a title is read only for these words (the start of a word, in the
// Polish copy: the quiz list is a Polish page, so the modules are read in
// Polish whatever language the visitor asked for, and a title written in
// another language names nothing). A title may name more than one kind.
const KINDS_BY_TITLE_WORD: readonly (readonly [RegExp, QuizResultKind])[] = [
  [/(?:^|[^\p{L}])kandyd/u, "candidate"],
  [/(?:^|[^\p{L}])prezydent/u, "candidate"],
  [/(?:^|[^\p{L}])parti/u, "party"],
  [/(?:^|[^\p{L}])komitet/u, "party"],
  [/(?:^|[^\p{L}])ideologi/u, "ideology"],
  [/(?:^|[^\p{L}])tożsamoś/u, "identity"],
];

const KIND_BY_TYPE: Partial<Record<QuizOrientation["type"], QuizResultKind>> = {
  identity: "identity",
  ideology: "ideology",
  party: "party",
  person: "candidate",
};

const RANKED_TYPES: ReadonlySet<ResultModule["type"]> = new Set([
  "horizontal_bar",
  "archetype",
]);

const readTitleKinds = (title: string): QuizResultKind[] => {
  const text = title.trim().toLowerCase();

  return KINDS_BY_TITLE_WORD.filter(([word]) => word.test(text)).map(
    ([, kind]) => kind,
  );
};

// What a module with a title of its own names, and a module without one by
// the types of its orientations. A title that names none of the kinds says
// something else, and then the party type is a borrowed one (a type of man or
// a sexual orientation is not a party): such a result tells the person
// something about themselves, so its party-typed orientations count as an
// identity. The other types are not borrowed and stay. A ranking of orientations
// that another module already names by its title (the same candidates by
// category) adds nothing: it is another view of them.
const readOwnKinds = (
  module: ResultModule,
  typeById: ReadonlyMap<string, QuizOrientation["type"]>,
  covered: ReadonlySet<string>,
): QuizResultKind[] => {
  const types = module.orientationIds.flatMap((id) => typeById.get(id) ?? []);
  const byType = types.flatMap((type) => KIND_BY_TYPE[type] ?? []);
  const title = module.copies.title?.trim();

  if (!title) return byType;

  const byTitle = readTitleKinds(title);

  if (byTitle.length > 0) return byTitle;

  return module.orientationIds
    .filter((id) => !covered.has(id))
    .flatMap((id) => typeById.get(id) ?? [])
    .flatMap((type) =>
      type === "party" ? "identity" : (KIND_BY_TYPE[type] ?? []),
    );
};

// The kinds of result a quiz gives, from its result modules: what the
// rankings and archetypes name, each by its title first and, without one, by
// the types of its orientations. A header has no title of its own, so it
// follows the rankings and archetypes that share an orientation with it, and
// only when none does, the types of its own orientations. The kinds are in a
// fixed order. `undefined` when the quiz has no module at all, so that the
// caller can read the kinds from the orientations; an empty list when it has
// modules but none of them names a kind the lists filter by.
export const getModuleResultKinds = (
  modules: readonly ResultModule[],
  orientations: readonly QuizOrientation[],
): QuizResultKind[] | undefined => {
  const typeById = new Map(orientations.map(({ id, type }) => [id, type]));
  const named = modules.filter(
    ({ type, orientationIds }) =>
      (RANKED_TYPES.has(type) || type === "header") &&
      orientationIds.length > 0,
  );

  if (modules.length === 0) return undefined;

  const ranked = named.filter(({ type }) => RANKED_TYPES.has(type));
  const kinds = new Set<QuizResultKind>();
  const covered = new Set(
    ranked
      .filter(({ copies }) => readTitleKinds(copies.title ?? "").length > 0)
      .flatMap(({ orientationIds }) => orientationIds),
  );

  for (const module of named) {
    if (module.type !== "header") {
      for (const kind of readOwnKinds(module, typeById, covered))
        kinds.add(kind);
      continue;
    }

    const followed = ranked.filter(({ orientationIds }) =>
      orientationIds.some((id) => module.orientationIds.includes(id)),
    );

    for (const each of followed.length > 0 ? followed : [module]) {
      for (const kind of readOwnKinds(each, typeById, covered)) kinds.add(kind);
    }
  }

  // A module of another kind - the axes grouped by ideology - holds no
  // orientation to go by, so only a title of its own that names a kind counts.
  for (const { type, copies } of modules) {
    if (type === "header" || RANKED_TYPES.has(type) || !copies.title) continue;
    for (const kind of readTitleKinds(copies.title)) kinds.add(kind);
  }

  return KINDS_IN_ORDER.filter((kind) => kinds.has(kind));
};

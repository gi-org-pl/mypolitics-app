import {
  LEGACY_LANGUAGE_PREFIXES,
  LEGACY_PATH_REDIRECTS,
} from "@/constants/redirects";
import { renameLegacyParams } from "@/utils/query-params/renameLegacyParams";
import { isAppQuizSlug } from "@/utils/quiz-slugs/isAppQuizSlug";

import { getLegacyQuizRedirect } from "./getLegacyQuizRedirect";
import { isHeroAddress } from "./isHeroAddress";

const LANGUAGE_PREFIX = new RegExp(
  `^/(?:${LEGACY_LANGUAGE_PREFIXES.join("|")})(?=/|$)`,
  "i",
);

const toSafePath = (path: string) => `/${path.replace(/^\/+/, "")}`;

// Where a legacy address leads, or nothing for an address that is not one:
// 1. a quiz of the legacy app that is migrated, or a session of it
//    (`getLegacyQuizRedirect`);
// 2. a group of legacy addresses with one replacement
//    (`LEGACY_PATH_REDIRECTS`), unless the address is a slug the first rule
//    leads to or the standing address of the quiz in the hero;
// 3. an address that only has a language prefix, which this app does not
//    use: the same address without it.
// The prefix is taken off first, so each rule sees one address, and the
// result is reached in one hop. The query is dropped, except for the groups
// that renamed an address to English.
export const getLegacyRedirect = (pathname: string, search = "") => {
  const unprefixed = toSafePath(pathname.replace(LANGUAGE_PREFIX, ""));
  const hasPrefix = LANGUAGE_PREFIX.test(pathname);
  const quiz = getLegacyQuizRedirect(unprefixed);

  if (quiz !== undefined) return quiz;

  const slug = /^\/quizzes\/([^/]+)\/?$/.exec(unprefixed)?.[1];

  if (slug === undefined || (!isAppQuizSlug(slug) && !isHeroAddress(slug))) {
    const group = LEGACY_PATH_REDIRECTS.find(({ pattern }) =>
      pattern.test(unprefixed),
    );

    if (group !== undefined) {
      const target = unprefixed.replace(group.pattern, group.to);
      const params = new URLSearchParams(search);
      const query = (renameLegacyParams(params) ?? params).toString();

      return group.keepQuery && query ? `${target}?${query}` : target;
    }
  }

  return hasPrefix ? unprefixed : undefined;
};

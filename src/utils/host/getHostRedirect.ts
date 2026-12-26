import { LEGACY_PATH_REDIRECTS } from "@/constants/redirects";
import type { HostRedirectAnswer } from "@/types/host";
import { renameLegacyParams } from "@/utils/query-params/renameLegacyParams";
import { getHostRedirects } from "@/utils/redirects/getHostRedirects";

const PERMANENT = getHostRedirects().map(({ pattern, ...row }) => ({
  ...row,
  pattern: new RegExp(pattern, "i"),
  status: 301,
}));

const TEMPORARY = LEGACY_PATH_REDIRECTS.filter(({ appOnly }) => appOnly).map(
  (group) => ({ ...group, status: 302 }),
);

// Where the host sends a legacy address: for good (301) by the list of
// `getHostRedirects`, and for now (302) for the groups whose replacement is
// not settled. Nothing for an address that is not a legacy one. No trailing
// slash is left for a second redirect to take off.
export const getHostRedirect = (
  pathname: string,
  search: string,
): HostRedirectAnswer | undefined => {
  const row = [...PERMANENT, ...TEMPORARY].find(({ pattern }) =>
    pattern.test(pathname),
  );

  if (row === undefined) return undefined;

  const target =
    pathname.replace(row.pattern, row.to).replace(/\/+$/, "") || "/";
  const params = new URLSearchParams(search);
  const query = (renameLegacyParams(params) ?? params).toString();

  return {
    status: row.status,
    target: row.keepQuery && query ? `${target}?${query}` : target,
  };
};

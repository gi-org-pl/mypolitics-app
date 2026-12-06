import { type MetaArgs, Navigate, useLocation } from "react-router";

import { LOGIN_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { getPageMeta } from "@/utils/document/getPageMeta";

export const meta = ({ matches }: MetaArgs) =>
  getPageMeta(
    { head: LOGIN_HEAD, path: PATHS.signIn(), noIndex: true },
    matches,
  );

// The old address of the sign-in page: it goes on to /sign-in with the same
// query and hash, replacing the visit, so old links and bookmarks still work.
export default function LegacySignInPage() {
  const { search, hash } = useLocation();

  return <Navigate to={`${PATHS.signIn()}${search}${hash}`} replace />;
}

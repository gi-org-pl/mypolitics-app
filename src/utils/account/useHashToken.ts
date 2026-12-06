import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { readHashToken } from "./readHashToken";

// The token of the e-mail link this page was opened with (`#token=`), read
// once, after the page has mounted: the pages of the links are prerendered,
// and the server has no hash, so a token read during the first render would
// make the browser's first render differ from the HTML. Until then
// `isRead` is false and the page shows nothing that depends on it. The hash
// then leaves the address, replacing the visit, so the token is not kept in
// the history or shared with a copied address.
export const useHashToken = (): { isRead: boolean; token?: string } => {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const [read, setRead] = useState<{ token?: string }>();

  useEffect(() => {
    if (read) return;

    setRead({ token: readHashToken(hash) });
    if (hash) void navigate({ pathname, search }, { replace: true });
  }, [read, hash, pathname, search, navigate]);

  return { isRead: read !== undefined, token: read?.token };
};

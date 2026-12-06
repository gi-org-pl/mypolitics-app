import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { readHashToken } from "./readHashToken";

// The token of the e-mail link this page was opened with (`#token=`), read
// once. The hash then leaves the address, replacing the visit, so the token
// is not kept in the history or shared with a copied address.
export const useHashToken = (): string | undefined => {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const [token] = useState(() => readHashToken(hash));

  useEffect(() => {
    if (hash) void navigate({ pathname, search }, { replace: true });
  }, [hash, pathname, search, navigate]);

  return token;
};

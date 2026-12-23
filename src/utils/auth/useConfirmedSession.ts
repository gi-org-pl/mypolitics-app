import { useEffect, useState } from "react";

import type { AuthSession } from "@/types/auth";

import { useAuthSession } from "./useAuthSession";

// The session, asked for once more when the app already holds a signed-in
// one as the page opens: the session may have ended since it was read, and a
// page that sent the person here because of that would get them straight
// back. Unknown until the answer; a sign-in on the page itself is not asked
// about.
export const useConfirmedSession = (): AuthSession => {
  const { session, refresh } = useAuthSession();
  const [isConfirmed, setIsConfirmed] = useState(
    session.status !== "signed-in",
  );

  useEffect(() => {
    if (isConfirmed) return;

    let isCurrent = true;

    void refresh().then(() => {
      if (isCurrent) setIsConfirmed(true);
    });

    return () => {
      isCurrent = false;
    };
  }, [isConfirmed, refresh]);

  return isConfirmed ? session : { status: "unknown" };
};

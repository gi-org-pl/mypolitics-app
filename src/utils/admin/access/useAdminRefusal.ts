import { useEffect } from "react";
import { useOutletContext } from "react-router";

import type { AdminOutletContext, AdminRefusal } from "@/types/admin";

// Hands a refusal of a request of a part of the panel to the /admin layout,
// so the panel turns into what its guard shows on arrival (the sign-in, the
// refusal, the Google sign-in) instead of a retry that would be refused
// again. Outside the layout it does nothing.
export const useAdminRefusal = (refusal?: AdminRefusal) => {
  const onRefusal = useOutletContext<AdminOutletContext | undefined>()
    ?.onRefusal;

  useEffect(() => {
    if (refusal) onRefusal?.(refusal);
  }, [refusal, onRefusal]);
};

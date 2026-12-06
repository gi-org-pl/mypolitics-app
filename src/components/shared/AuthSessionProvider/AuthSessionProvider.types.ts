import type { ReactNode } from "react";

import type { AccountClient } from "@/types/auth";

export interface AuthSessionProviderProps {
  client?: AccountClient; // default: the app's client
  children: ReactNode;
}

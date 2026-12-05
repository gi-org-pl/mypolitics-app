import type { ReactNode } from "react";

import type { TextStorage } from "@/types/storage";

export interface ConsentProviderProps {
  // Where the choice is kept; the storage of the browser kept between
  // visits by default.
  storage?: TextStorage;
  children: ReactNode;
}

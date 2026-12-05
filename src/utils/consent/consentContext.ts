import { createContext } from "react";

import type { ConsentValue } from "@/types/consent";

export const ConsentContext = createContext<ConsentValue | null>(null);

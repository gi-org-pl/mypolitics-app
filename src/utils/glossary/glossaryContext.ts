import { createContext } from "react";

import type { OpenGlossary } from "@/types/glossary";

export const GlossaryContext = createContext<OpenGlossary | null>(null);

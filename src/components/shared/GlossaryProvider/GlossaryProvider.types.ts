import type { ReactNode } from "react";

export interface GlossaryProviderProps {
  children: ReactNode;
  sampleQuizHref?: string; // where the glossary's "Zobacz przykładowy quiz" leads
}

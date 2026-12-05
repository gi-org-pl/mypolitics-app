import { useContext } from "react";

import type { OpenGlossary } from "@/types/glossary";

import { GlossaryContext } from "./glossaryContext";

// Opens the glossary from anywhere in the editor. Only inside
// GlossaryProvider, which the editor puts around its page.
export const useOpenGlossary = (): OpenGlossary => {
  const open = useContext(GlossaryContext);

  if (!open) {
    throw new Error("useOpenGlossary is used outside GlossaryProvider");
  }

  return open;
};

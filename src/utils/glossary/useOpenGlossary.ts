import { useContext } from "react";

import type { OpenGlossary } from "@/types/glossary";

import { GlossaryContext } from "./glossaryContext";

// Opens the glossary from anywhere in the app. Only inside
// GlossaryProvider, which the root of the app puts around every page.
export const useOpenGlossary = (): OpenGlossary => {
  const open = useContext(GlossaryContext);

  if (!open) {
    throw new Error("useOpenGlossary is used outside GlossaryProvider");
  }

  return open;
};

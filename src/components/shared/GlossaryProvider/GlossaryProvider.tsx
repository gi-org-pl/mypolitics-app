import { GlossaryDrawer } from "@/components/shared/GlossaryDrawer/GlossaryDrawer";
import { GlossaryContext } from "@/utils/glossary/glossaryContext";

import type { GlossaryProviderProps } from "./GlossaryProvider.types";
import { useGlossaryState } from "./utils/useGlossaryState";

// Lets any term or button of the app open the glossary, with
// useOpenGlossary, and shows it while it is open. The root of the app puts
// it around every page, so a term works in the editor and in the results
// alike.
export const GlossaryProvider = ({
  children,
  sampleQuizHref,
}: GlossaryProviderProps) => {
  const { state, open, close } = useGlossaryState();

  return (
    <GlossaryContext value={open}>
      {children}
      {state && (
        <GlossaryDrawer
          entryId={state.entryId}
          sampleQuizHref={sampleQuizHref}
          onClose={close}
        />
      )}
    </GlossaryContext>
  );
};

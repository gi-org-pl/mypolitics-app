import { useCallback, useEffect, useMemo, useState } from "react";

import {
  CONSENT_POLICY_VERSION,
  CONSENT_STORAGE_KEY,
} from "@/constants/consent";
import type {
  ConsentCategories,
  ConsentCategory,
  ConsentChoice,
  ConsentState,
  ConsentValue,
} from "@/types/consent";
import type { TextStorage } from "@/types/storage";
import { readConsentChoice } from "@/utils/consent/readConsentChoice";
import { toAllCategories } from "@/utils/consent/toAllCategories";
import { toJsonStorage } from "@/utils/storage/toJsonStorage";

// The consent of the person and the ways to change it. The stored choice is
// read after the first render, so a page built ahead of time and the page in
// the browser start the same: unknown, with no banner. A choice made or taken
// back in another tab is read again, so it holds in every open tab at once. A
// new choice is stored with the version of the policy and the time, and closes
// the settings.
export const useConsentState = (
  storage: TextStorage | undefined,
): ConsentValue => {
  const [state, setState] = useState<ConsentState>({ status: "unknown" });
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  useEffect(() => {
    const read = () => {
      const choice = readConsentChoice(storage, Date.now());

      setState(
        choice ? { status: "decided", choice } : { status: "undecided" },
      );
    };
    // The key is null when the whole storage was cleared.
    const onStorage = ({ key }: StorageEvent) => {
      if (key === null || key === CONSENT_STORAGE_KEY) read();
    };

    read();
    if (!storage) return;

    window.addEventListener("storage", onStorage);

    return () => window.removeEventListener("storage", onStorage);
  }, [storage]);

  const save = useCallback(
    (categories: ConsentCategories) => {
      const choice: ConsentChoice = {
        version: CONSENT_POLICY_VERSION,
        decidedAt: new Date().toISOString(),
        categories,
      };

      if (storage) {
        toJsonStorage<ConsentChoice>(storage).setItem(
          CONSENT_STORAGE_KEY,
          choice,
        );
      }

      setState({ status: "decided", choice });
      setIsSettingsOpen(false);
    },
    [storage],
  );

  return useMemo(
    () => ({
      state,
      hasConsent: (category: ConsentCategory) =>
        category === "necessary" ||
        (state.status === "decided" &&
          state.choice.categories[category] === true),
      acceptAll: () => save(toAllCategories(true)),
      rejectOptional: () => save(toAllCategories(false)),
      save,
      isSettingsOpen,
      openSettings: () => setIsSettingsOpen(true),
      closeSettings: () => setIsSettingsOpen(false),
    }),
    [state, isSettingsOpen, save],
  );
};

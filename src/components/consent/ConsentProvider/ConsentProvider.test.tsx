import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import {
  CONSENT_POLICY_VERSION,
  CONSENT_STORAGE_KEY,
} from "@/constants/consent";
import { toAllCategories } from "@/utils/consent/toAllCategories";
import { useConsent } from "@/utils/consent/useConsent";
import { createMemoryStorage } from "@/utils/storage/createMemoryStorage";

import { ConsentProvider } from "./ConsentProvider";

const Status = () => {
  const { state, hasConsent } = useConsent();

  return (
    <p>
      {state.status} {String(hasConsent("ga4"))}
    </p>
  );
};

describe("<ConsentProvider />", () => {
  afterEach(() => {
    localStorage.clear();
  });

  describe("given the storage it is handed", () => {
    it("gives the components inside the choice stored there", () => {
      const storage = createMemoryStorage();

      storage.setItem(
        CONSENT_STORAGE_KEY,
        JSON.stringify({
          version: CONSENT_POLICY_VERSION,
          decidedAt: new Date().toISOString(),
          categories: toAllCategories(true),
        }),
      );
      render(
        <ConsentProvider storage={storage}>
          <Status />
        </ConsentProvider>,
      );

      expect(screen.getByText("decided true")).toBeInTheDocument();
    });
  });

  describe("given no storage of its own", () => {
    it("reads the storage of the browser", () => {
      localStorage.setItem(
        CONSENT_STORAGE_KEY,
        JSON.stringify({
          version: CONSENT_POLICY_VERSION,
          decidedAt: new Date().toISOString(),
          categories: toAllCategories(false),
        }),
      );
      render(
        <ConsentProvider>
          <Status />
        </ConsentProvider>,
      );

      expect(screen.getByText("decided false")).toBeInTheDocument();
    });
  });
});

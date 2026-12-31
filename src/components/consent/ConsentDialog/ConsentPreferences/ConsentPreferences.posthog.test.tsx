import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { toAllCategories } from "@/utils/consent/toAllCategories";
import { createConsentValue } from "@/utils/vitest/consent/createConsentValue";
import { renderWithConsent } from "@/utils/vitest/consent/renderWithConsent";

import { ConsentPreferences } from "./ConsentPreferences";

vi.mock("@/constants/analytics", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  POSTHOG_KEY: "phc_Test1",
}));

describe("<ConsentPreferences />", () => {
  describe("given a build with a PostHog project", () => {
    it("asks about PostHog too, before the ads, and saves it", () => {
      const consent = createConsentValue();

      renderWithConsent(<ConsentPreferences titleId="t" />, consent);

      const posthog = screen.getByRole("switch", { name: "PostHog" });

      expect(screen.getAllByRole("switch").indexOf(posthog)).toBe(1);
      expect(posthog).not.toBeChecked();

      fireEvent.click(posthog);
      fireEvent.click(
        screen.getByRole("button", { name: "Akceptuję wybrane" }),
      );

      expect(consent.save).toHaveBeenCalledWith({
        ...toAllCategories(false),
        posthog: true,
      });
    });
  });
});

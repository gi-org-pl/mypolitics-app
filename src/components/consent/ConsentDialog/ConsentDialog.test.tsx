import { fireEvent, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it } from "vitest";

import { toAllCategories } from "@/utils/consent/toAllCategories";
import { createConsentValue } from "@/utils/vitest/consent/createConsentValue";
import { renderWithConsent } from "@/utils/vitest/consent/renderWithConsent";

import { ConsentDialog } from "./ConsentDialog";

const CHOICE = {
  version: "1.0",
  decidedAt: "2026-12-05T10:00:00.000Z",
  categories: toAllCategories(false),
};

// The preferences are downloaded on demand; in a busy test run their first
// import can take longer than a query waits, so they are imported once up
// front, as a browser that has them in its cache would.
beforeAll(async () => {
  await import("./ConsentPreferences/ConsentPreferences");
});

describe("<ConsentDialog />", () => {
  describe("given a person who has not chosen", () => {
    it("asks about cookies in a dialog that cannot be closed without a choice", () => {
      renderWithConsent(<ConsentDialog />, createConsentValue());

      expect(
        screen.getByRole("dialog", { name: "Cenimy Twoją prywatność" }),
      ).toBeInTheDocument();
      expect(
        screen.queryByRole("button", { name: "Zamknij" }),
      ).not.toBeInTheDocument();
    });

    it("shows the preferences instead once they are asked for", async () => {
      renderWithConsent(
        <ConsentDialog />,
        createConsentValue({ isSettingsOpen: true }),
      );

      expect(
        await screen.findByRole("dialog", {
          name: "Cele przetwarzania Twoich danych",
        }),
      ).toBeInTheDocument();
      expect(
        screen.queryByRole("button", { name: "Zamknij" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("given a person who has chosen and opened the preferences", () => {
    it("shows them with a way to close without a change", async () => {
      const consent = createConsentValue({
        state: { status: "decided", choice: CHOICE },
        isSettingsOpen: true,
      });

      renderWithConsent(<ConsentDialog />, consent);
      fireEvent.click(await screen.findByRole("button", { name: "Zamknij" }));

      expect(consent.closeSettings).toHaveBeenCalledOnce();
      expect(consent.save).not.toHaveBeenCalled();
    });
  });

  describe("given a person who has not chosen, on a legal document", () => {
    it.each([
      "/privacy",
      "/terms",
      "/gdpr",
      "/privacy/",
      "/Privacy",
      "/TERMS/",
    ])("lets them read %s without asking", (path) => {
      const { container } = renderWithConsent(
        <ConsentDialog />,
        createConsentValue(),
        path,
      );

      expect(container).toBeEmptyDOMElement();
    });

    it("still shows the preferences opened from the footer, with a way to close them", async () => {
      renderWithConsent(
        <ConsentDialog />,
        createConsentValue({ isSettingsOpen: true }),
        "/privacy",
      );

      expect(
        await screen.findByRole("dialog", {
          name: "Cele przetwarzania Twoich danych",
        }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Zamknij" }),
      ).toBeInTheDocument();
    });
  });

  describe("given a person who has not chosen, on any other page", () => {
    it("asks", () => {
      renderWithConsent(<ConsentDialog />, createConsentValue(), "/quizzes");

      expect(
        screen.getByRole("dialog", { name: "Cenimy Twoją prywatność" }),
      ).toBeInTheDocument();
    });
  });

  describe("given no reason to show it", () => {
    it.each([
      ["the stored choice is not read yet", { state: { status: "unknown" } }],
      [
        "the person has chosen",
        { state: { status: "decided", choice: CHOICE } },
      ],
    ] as const)("shows nothing when %s", (_, overrides) => {
      const { container } = renderWithConsent(
        <ConsentDialog />,
        createConsentValue(overrides),
      );

      expect(container).toBeEmptyDOMElement();
    });
  });
});

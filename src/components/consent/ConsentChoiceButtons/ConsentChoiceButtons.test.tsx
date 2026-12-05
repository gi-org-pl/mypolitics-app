import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createConsentValue } from "@/utils/vitest/consent/createConsentValue";
import { renderWithConsent } from "@/utils/vitest/consent/renderWithConsent";

import { ConsentChoiceButtons } from "./ConsentChoiceButtons";

describe("<ConsentChoiceButtons />", () => {
  describe("given a person who has not chosen", () => {
    it("offers refusing and accepting in the same style", () => {
      renderWithConsent(<ConsentChoiceButtons />, createConsentValue());

      const reject = screen.getByRole("button", {
        name: "Odrzucam opcjonalne",
      });
      const accept = screen.getByRole("button", {
        name: "Akceptuję wszystkie",
      });

      expect(reject.className).toBe(accept.className);
    });

    it("puts another action before them", () => {
      renderWithConsent(
        <ConsentChoiceButtons>
          <button type="button">Ustawienia</button>
        </ConsentChoiceButtons>,
        createConsentValue(),
      );

      expect(
        screen.getAllByRole("button").map((button) => button.textContent),
      ).toEqual(["Ustawienia", "Odrzucam opcjonalne", "Akceptuję wszystkie"]);
    });
  });

  describe("when a button is pressed", () => {
    it("refuses or accepts", () => {
      const consent = createConsentValue();

      renderWithConsent(<ConsentChoiceButtons />, consent);
      fireEvent.click(
        screen.getByRole("button", { name: "Odrzucam opcjonalne" }),
      );
      fireEvent.click(
        screen.getByRole("button", { name: "Akceptuję wszystkie" }),
      );

      expect(consent.rejectOptional).toHaveBeenCalledOnce();
      expect(consent.acceptAll).toHaveBeenCalledOnce();
    });
  });
});

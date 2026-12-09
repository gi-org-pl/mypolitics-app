import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { GlossaryContext } from "@/utils/glossary/glossaryContext";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EDITED_ORIENTATION_VALUES } from "../OrientationForm.fixtures";
import { OrientationFormFields } from "./OrientationFormFields";

const renderFields = (
  props: Partial<Parameters<typeof OrientationFormFields>[0]> = {},
) => {
  const onChange = vi.fn();

  renderWithI18n(
    <GlossaryContext value={vi.fn()}>
      <OrientationFormFields
        idPrefix="form"
        values={EDITED_ORIENTATION_VALUES}
        onChange={onChange}
        {...props}
      />
    </GlossaryContext>,
  );

  return { onChange };
};

describe("<OrientationFormFields />", () => {
  describe("given the values of an orientation", () => {
    it("shows each in its field", () => {
      renderFields();

      expect(screen.getByRole("textbox", { name: "Nazwa" })).toHaveValue(
        "Rowerzysta",
      );
      expect(
        screen.getByRole("button", { name: "Typ orientacji" }),
      ).toHaveTextContent("Tożsamość");
      expect(
        screen.getByRole("button", { name: "Kolor Morski" }),
      ).toBeInTheDocument();
      expect(screen.getByRole("textbox", { name: "Krótki opis" })).toHaveValue(
        EDITED_ORIENTATION_VALUES.description,
      );
    });
  });

  describe("when a field changes", () => {
    it("passes on the field and its value", () => {
      const { onChange } = renderFields();

      fireEvent.change(screen.getByRole("textbox", { name: "Nazwa" }), {
        target: { value: "Piechur" },
      });
      fireEvent.change(screen.getByRole("textbox", { name: "Krótki opis" }), {
        target: { value: "Krótko" },
      });
      fireEvent.change(
        screen.getByRole("textbox", { name: "Długi opis opcjonalnie" }),
        { target: { value: "Długo" } },
      );
      fireEvent.change(
        screen.getByRole("textbox", { name: "Strona internetowa opcjonalnie" }),
        { target: { value: "https://piechur.pl" } },
      );
      fireEvent.click(screen.getByRole("button", { name: "Kolor Morski" }));
      fireEvent.click(screen.getByRole("menuitemradio", { name: "Indygo" }));

      expect(onChange.mock.calls).toEqual([
        ["name", "Piechur"],
        ["description", "Krótko"],
        ["fullDescription", "Długo"],
        ["website", "https://piechur.pl"],
        ["color", 23],
      ]);
    });

    it("passes on a kind picked in the select", async () => {
      const { onChange } = renderFields();

      fireEvent.pointerDown(
        screen.getByRole("button", { name: "Typ orientacji" }),
        { button: 0, ctrlKey: false, pointerType: "mouse" },
      );
      fireEvent.click(
        await screen.findByRole("menuitemradio", { name: /Miejsce/ }),
      );

      expect(onChange).toHaveBeenCalledWith("kind", "place");
    });
  });

  describe("given a website that is not https", () => {
    it("marks the field and says what it needs", () => {
      renderFields({ isWebsiteInvalid: true });

      expect(
        screen.getByRole("textbox", { name: "Strona internetowa opcjonalnie" }),
      ).toHaveAttribute("aria-invalid", "true");
      expect(
        screen.getByText("Podaj cały adres, zaczynając od https://"),
      ).toBeInTheDocument();
    });
  });
});

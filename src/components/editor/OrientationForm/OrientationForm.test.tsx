import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { GlossaryContext } from "@/utils/glossary/glossaryContext";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { renderWithInlineClose } from "@/utils/vitest/renderWithInlineClose";

import { OrientationForm } from "./OrientationForm";
import {
  EDITED_ORIENTATION_VALUES,
  NEW_ORIENTATION_VALUES,
  ORIENTATION_USES,
} from "./OrientationForm.fixtures";

const renderForm = (
  props: Partial<Parameters<typeof OrientationForm>[0]> = {},
) => {
  const onSubmit = vi.fn();
  const onDelete = vi.fn();
  const onClose = vi.fn();

  renderWithI18n(
    <GlossaryContext value={vi.fn()}>
      <OrientationForm
        isOpen
        initialValues={EDITED_ORIENTATION_VALUES}
        onSubmit={onSubmit}
        onDelete={onDelete}
        onClose={onClose}
        {...props}
      />
    </GlossaryContext>,
  );

  return { onSubmit, onDelete, onClose };
};

const nameField = () => screen.getByRole("textbox", { name: "Nazwa" });
const newForm = {
  isNew: true,
  initialValues: NEW_ORIENTATION_VALUES,
  onDelete: undefined,
};

describe("<OrientationForm />", () => {
  describe("given a new orientation", () => {
    it("is titled Nowa orientacja, with every field and no delete", () => {
      renderForm(newForm);

      expect(
        within(screen.getByRole("dialog")).getByText("Nowa orientacja"),
      ).toBeInTheDocument();
      expect(nameField()).toHaveValue("");
      expect(nameField()).toHaveFocus();
      expect(
        screen.getByRole("button", { name: "Typ orientacji" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Kolor Niebieski" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("textbox", { name: "Krótki opis" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("textbox", { name: "Długi opis opcjonalnie" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("textbox", { name: "Strona internetowa opcjonalnie" }),
      ).toHaveAttribute("placeholder", "https://");
      expect(screen.queryByRole("button", { name: "Usuń" })).toBeNull();
    });

    it("adds it with the values filled in", () => {
      const { onSubmit } = renderForm(newForm);

      fireEvent.change(nameField(), { target: { value: " Niskie podatki " } });
      fireEvent.click(screen.getByRole("button", { name: "Kolor Niebieski" }));
      fireEvent.click(screen.getByRole("menuitemradio", { name: "Morski" }));
      fireEvent.change(screen.getByRole("textbox", { name: "Krótki opis" }), {
        target: { value: "Mniej podatków" },
      });
      fireEvent.click(screen.getByRole("button", { name: "Dodaj orientację" }));

      expect(onSubmit).toHaveBeenCalledWith({
        ...NEW_ORIENTATION_VALUES,
        name: "Niskie podatki",
        color: 20,
        description: "Mniej podatków",
      });
    });

    it("refuses to add it without a name", () => {
      const { onSubmit } = renderForm(newForm);

      fireEvent.click(screen.getByRole("button", { name: "Dodaj orientację" }));

      expect(onSubmit).not.toHaveBeenCalled();
      expect(screen.getByText("Podaj nazwę orientacji.")).toBeInTheDocument();
      expect(nameField()).toHaveFocus();
    });
  });

  describe("given an orientation being edited", () => {
    it("is titled Edytuj orientację and saves the changes", () => {
      const { onSubmit } = renderForm();

      expect(
        within(screen.getByRole("dialog")).getByText("Edytuj orientację"),
      ).toBeInTheDocument();
      fireEvent.change(
        screen.getByRole("textbox", { name: "Długi opis opcjonalnie" }),
        { target: { value: "Codziennie" } },
      );
      fireEvent.click(screen.getByRole("button", { name: "Zapisz" }));

      expect(onSubmit).toHaveBeenCalledWith({
        ...EDITED_ORIENTATION_VALUES,
        fullDescription: "Codziennie",
      });
    });

    it("changes the kind from the select", async () => {
      const { onSubmit } = renderForm();

      fireEvent.pointerDown(
        screen.getByRole("button", { name: "Typ orientacji" }),
        { button: 0, ctrlKey: false, pointerType: "mouse" },
      );
      fireEvent.click(
        await screen.findByRole("menuitemradio", { name: /Styl/ }),
      );
      fireEvent.click(screen.getByRole("button", { name: "Zapisz" }));

      expect(onSubmit).toHaveBeenCalledWith({
        ...EDITED_ORIENTATION_VALUES,
        kind: "style",
      });
    });

    it("refuses a website that is not https", () => {
      const { onSubmit } = renderForm();
      const website = screen.getByRole("textbox", {
        name: "Strona internetowa opcjonalnie",
      });

      fireEvent.change(website, { target: { value: "http://rower.pl" } });
      fireEvent.click(screen.getByRole("button", { name: "Zapisz" }));

      expect(onSubmit).not.toHaveBeenCalled();
      expect(
        screen.getByText("Podaj cały adres, zaczynając od https://"),
      ).toBeInTheDocument();
      expect(website).toHaveFocus();
    });

    it("says that a name another orientation has is taken", () => {
      renderForm({ takenNames: ["Kierowca"] });

      fireEvent.change(nameField(), { target: { value: "kierowca" } });

      expect(nameField()).toHaveAccessibleDescription("Taka nazwa już jest.");
    });

    it("says that a new name replaces the gendered forms, once renamed", () => {
      renderForm({ hasGenderedForms: true });
      const notice =
        "Ta orientacja ma formę męską i żeńską - nowa nazwa zastąpi obie.";

      expect(screen.queryByText(notice)).toBeNull();
      fireEvent.change(nameField(), { target: { value: "Cyklista" } });

      expect(screen.getByText(notice)).toBeInTheDocument();
    });
  });

  describe("when closed", () => {
    it("closes with the cross and with Anuluj, sending nothing", () => {
      const { onClose, onSubmit } = renderForm();

      fireEvent.click(screen.getByRole("button", { name: "Zamknij" }));
      fireEvent.click(screen.getByRole("button", { name: "Anuluj" }));

      expect(onClose).toHaveBeenCalledTimes(2);
      expect(onSubmit).not.toHaveBeenCalled();
    });
  });

  describe("when Usuń is pressed", () => {
    it("asks first, saying where the orientation is used", () => {
      const { onDelete } = renderForm({ uses: ORIENTATION_USES });

      fireEvent.click(screen.getByRole("button", { name: "Usuń" }));

      expect(
        screen.getByText("Usunąć orientację „Rowerzysta”?"),
      ).toBeInTheDocument();
      expect(
        screen.getByText(
          "Jest użyta w 2 pytaniach (4 odpowiedzi), na osi „Transport” i w module Kompas. Zniknie ze wszystkich tych miejsc.",
        ),
      ).toBeInTheDocument();
      expect(onDelete).not.toHaveBeenCalled();
    });

    it("comes back to the form as it was when the author cancels", () => {
      const { onDelete } = renderForm();

      fireEvent.change(nameField(), { target: { value: "Cyklista" } });
      fireEvent.click(screen.getByRole("button", { name: "Usuń" }));
      const confirmation = screen
        .getAllByRole("dialog")
        .find((dialog) => dialog.textContent?.includes("Usunąć orientację"));

      fireEvent.click(
        within(confirmation as HTMLElement).getByRole("button", {
          name: "Anuluj",
        }),
      );

      expect(nameField()).toHaveValue("Cyklista");
      expect(onDelete).not.toHaveBeenCalled();
    });

    it("deletes it once the slider reaches the end", () => {
      const { onDelete } = renderForm();

      fireEvent.click(screen.getByRole("button", { name: "Usuń" }));
      fireEvent.keyDown(screen.getByRole("slider"), { key: "End" });

      expect(onDelete).toHaveBeenCalledTimes(1);
    });
  });
  describe("when the avatar changes", () => {
    it("sends the new avatar with the other values, the symbols of the others marked", () => {
      const { onSubmit } = renderForm({ usedSymbols: ["mp-rose"] });

      fireEvent.click(screen.getByRole("radio", { name: "Sylwetka" }));
      fireEvent.click(
        screen.getByRole("button", { name: "róża (ma ją inna orientacja)" }),
      );
      fireEvent.click(screen.getByRole("button", { name: "Zapisz" }));

      expect(onSubmit).toHaveBeenCalledWith({
        ...EDITED_ORIENTATION_VALUES,
        avatar: {
          ...EDITED_ORIENTATION_VALUES.avatar,
          style: "04",
          symbol: "mp-rose",
        },
      });
    });
  });

  describe("when an icon is chosen in place of the avatar", () => {
    it("sends the icon look with the chosen icon, the icons of the others marked, the avatar kept", () => {
      const { onSubmit } = renderForm({ usedIcons: ["fa-dove"] });

      fireEvent.click(screen.getByRole("radio", { name: "Ikona" }));
      fireEvent.click(
        screen.getByRole("button", { name: "gołąb (ma ją inna orientacja)" }),
      );
      fireEvent.click(screen.getByRole("button", { name: "Zapisz" }));

      expect(onSubmit).toHaveBeenCalledWith({
        ...EDITED_ORIENTATION_VALUES,
        look: "icon",
        icon: "fa-dove",
      });
    });
  });

  describe("when the parent renders again with a new close callback", () => {
    it("leaves the focus where it was", () => {
      const { rerender } = renderWithInlineClose((close) => (
        <GlossaryContext value={vi.fn()}>
          <OrientationForm
            isOpen
            initialValues={EDITED_ORIENTATION_VALUES}
            onSubmit={vi.fn()}
            onClose={close}
          />
        </GlossaryContext>
      ));
      const control = screen.getByRole("textbox", { name: "Krótki opis" });

      control.focus();
      rerender();

      expect(control).toHaveFocus();
    });
  });
});

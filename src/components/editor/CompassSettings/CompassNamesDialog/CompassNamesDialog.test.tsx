import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { renderWithInlineClose } from "@/utils/vitest/renderWithInlineClose";

import { CompassNamesDialog } from "./CompassNamesDialog";

const MODULE = {
  values: [
    { key: "label.centre", value: { pl: "Centrum" } },
    { key: "label.topLeftModerate", value: { pl: "Miasto pieszych" } },
    { key: "label.topLeftModerateShort", value: { pl: "Piesi" } },
    { key: "label.topLeftExtreme", value: { pl: "Skrajni piesi" } },
    { key: "label.horizontalStartModerate", value: { pl: "Ostrożni" } },
    { key: "label.horizontalStartExtreme", value: { pl: "Bardzo ostrożni" } },
  ],
};

const COLORS = {
  topLeft: "#112233",
  topRight: "#223344",
  bottomLeft: "#334455",
  bottomRight: "#445566",
};

const renderDialog = (
  props: Partial<Parameters<typeof CompassNamesDialog>[0]> = {},
) => {
  const onSave = vi.fn();
  const onClose = vi.fn();
  const onKeyDown = vi.fn();

  renderWithI18n(
    <div onKeyDown={onKeyDown}>
      <CompassNamesDialog
        module={MODULE as never}
        lang="pl"
        colors={COLORS}
        axisNames={{ horizontal: "Budżet", vertical: "Transport" }}
        onSave={onSave}
        onClose={onClose}
        {...props}
      />
    </div>,
  );

  return { onSave, onClose, onKeyDown };
};

const type = (name: string, value: string) =>
  fireEvent.change(screen.getByRole("textbox", { name }), {
    target: { value },
  });

describe("<CompassNamesDialog />", () => {
  describe("given a module with names", () => {
    it("shows the title, the intro and the name of the middle", () => {
      renderDialog();

      expect(screen.getByText("Nazwy na mapie kompasu")).toBeInTheDocument();
      expect(
        screen.getByText(/Nazwy pokazują się na mapie i w opisie wyniku/),
      ).toBeInTheDocument();
      expect(screen.getByRole("textbox", { name: "Środek" })).toHaveValue(
        "Centrum",
      );
    });

    it("shows the moderate names of the corners first", () => {
      renderDialog();

      expect(
        screen.getByRole("textbox", { name: "Lewa góra: pełna nazwa" }),
      ).toHaveValue("Miasto pieszych");
      expect(
        screen.getByRole("textbox", { name: "Lewa góra: krótka nazwa" }),
      ).toHaveValue("Piesi");
      expect(
        screen.getByRole("textbox", { name: "Prawy dół: pełna nazwa" }),
      ).toHaveValue("");
    });

    it("names the ends of the axes after the axes", () => {
      renderDialog();

      expect(
        screen.getByRole("textbox", { name: "Budżet: lewa strona" }),
      ).toHaveValue("Ostrożni");
      expect(
        screen.getByRole("textbox", { name: "Budżet: prawa strona" }),
      ).toHaveValue("");
      expect(
        screen.getByRole("textbox", { name: "Transport: dół" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("textbox", { name: "Transport: góra" }),
      ).toBeInTheDocument();
    });
  });

  describe("given axes without names", () => {
    it("falls back to Oś X and Oś Y", () => {
      renderDialog({ axisNames: {} });

      expect(
        screen.getByRole("textbox", { name: "Oś X: lewa strona" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("textbox", { name: "Oś Y: góra" }),
      ).toBeInTheDocument();
    });
  });

  describe("when the extreme level is chosen", () => {
    it("shows the names of that level", () => {
      renderDialog();

      fireEvent.click(screen.getByRole("radio", { name: "Skrajny" }));

      expect(
        screen.getByRole("textbox", { name: "Lewa góra: pełna nazwa" }),
      ).toHaveValue("Skrajni piesi");
      expect(
        screen.getByRole("textbox", { name: "Lewa góra: krótka nazwa" }),
      ).toHaveValue("");
      expect(
        screen.getByRole("textbox", { name: "Budżet: lewa strona" }),
      ).toHaveValue("Bardzo ostrożni");
    });

    it("keeps what was typed at the other level", () => {
      renderDialog();

      type("Lewa góra: pełna nazwa", "Nowa");
      fireEvent.click(screen.getByRole("radio", { name: "Skrajny" }));
      fireEvent.click(screen.getByRole("radio", { name: "Umiarkowany" }));

      expect(
        screen.getByRole("textbox", { name: "Lewa góra: pełna nazwa" }),
      ).toHaveValue("Nowa");
    });
  });

  describe("when a name of a corner is focused", () => {
    it("marks that corner on the small map", () => {
      renderDialog();

      fireEvent.focus(
        screen.getByRole("textbox", { name: "Prawa góra: pełna nazwa" }),
      );

      expect(
        screen.getByTestId("compass-names-corner-topRight"),
      ).toHaveAttribute("data-active", "true");
      expect(
        screen.getByTestId("compass-names-corner-topLeft"),
      ).toHaveAttribute("data-active", "false");
    });
  });

  describe("when Zapisz is pressed", () => {
    it("passes the names that changed", () => {
      const { onSave, onClose } = renderDialog();

      type("Środek", "Rynek");
      type("Budżet: prawa strona", "Śmiali");
      fireEvent.click(screen.getByRole("button", { name: "Zapisz" }));

      expect(onSave).toHaveBeenCalledWith([
        { key: "label.centre", value: { pl: "Rynek" } },
        { key: "label.horizontalEndModerate", value: { pl: "Śmiali" } },
      ]);
      expect(onClose).not.toHaveBeenCalled();
    });

    it("passes nothing when no name changed", () => {
      const { onSave } = renderDialog();

      fireEvent.click(screen.getByRole("button", { name: "Zapisz" }));

      expect(onSave).toHaveBeenCalledWith([]);
    });
  });

  describe("when Anuluj or the cross is pressed", () => {
    it("closes without saving", () => {
      const { onSave, onClose } = renderDialog();

      type("Środek", "Rynek");
      fireEvent.click(screen.getByRole("button", { name: "Anuluj" }));
      fireEvent.click(screen.getByRole("button", { name: "Zamknij" }));

      expect(onClose).toHaveBeenCalledTimes(2);
      expect(onSave).not.toHaveBeenCalled();
    });
  });

  describe("when Escape is pressed", () => {
    it("closes and does not reach the settings around it", () => {
      const { onClose, onKeyDown } = renderDialog();

      fireEvent.keyDown(screen.getByRole("textbox", { name: "Środek" }), {
        key: "Escape",
      });

      expect(onClose).toHaveBeenCalledTimes(1);
      expect(onKeyDown).not.toHaveBeenCalled();
    });

    it("ignores other keys", () => {
      const { onClose, onKeyDown } = renderDialog();

      fireEvent.keyDown(screen.getByRole("textbox", { name: "Środek" }), {
        key: "a",
      });

      expect(onClose).not.toHaveBeenCalled();
      expect(onKeyDown).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a computer", () => {
    it("is a dialog of a fixed width", () => {
      renderDialog();

      const dialog = screen.getByRole("dialog");

      expect(dialog.className).toContain("w-160");
      expect(dialog.className).not.toContain("h-dvh");
      expect(within(dialog).getByText("Poziom")).toBeInTheDocument();
    });
  });

  describe("given a phone", () => {
    it("takes the whole screen", () => {
      renderDialog({ isPhone: true });

      const dialog = screen.getByRole("dialog");

      expect(dialog.className).toContain("h-dvh");
      expect(dialog.className).not.toContain("w-160");
    });
  });

  describe("when the parent renders again with a new close callback", () => {
    it("leaves the focus where it was", () => {
      const { rerender } = renderWithInlineClose((close) => (
        <CompassNamesDialog
          module={MODULE as never}
          lang="pl"
          colors={COLORS}
          axisNames={{}}
          onSave={vi.fn()}
          onClose={close}
        />
      ));
      const control = screen.getByRole("textbox", { name: "Środek" });

      control.focus();
      rerender();

      expect(control).toHaveFocus();
    });
  });
});

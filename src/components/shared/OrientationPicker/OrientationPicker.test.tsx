import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { OrientationPicker } from "./OrientationPicker";

const GROUPS = [
  {
    id: "organisation",
    label: "Organizacje",
    orientations: [
      { id: "a", name: "Komitet Zielone Miasto", color: "#3E9B5B" },
      { id: "b", name: "Komitet Rozsądny Budżet", color: "#B5523B" },
    ],
  },
  {
    id: "pole",
    label: "Bieguny",
    iconUrl: "pole.svg",
    orientations: [
      { id: "c", name: "Miasto pieszych", color: "#3E9B5B" },
      { id: "d", name: "Miasto kierowców", color: "#5C6BC0" },
    ],
  },
];

const setup = (
  props: Partial<Parameters<typeof OrientationPicker>[0]> = {},
) => {
  const handlers = { onDone: vi.fn(), onClose: vi.fn() };

  renderWithI18n(
    <OrientationPicker
      heading="Dodaj do"
      targetName="Zgadzam się"
      groups={GROUPS}
      {...handlers}
      {...props}
    />,
  );

  return handlers;
};

describe("<OrientationPicker />", () => {
  describe("given groups of orientations", () => {
    it("names its target and lists every group with its orientations", () => {
      setup();

      expect(
        screen.getByRole("region", { name: "Dodaj do Zgadzam się" }),
      ).toBeTruthy();
      expect(screen.getAllByRole("checkbox")).toHaveLength(4);
      expect(
        screen
          .getByRole("group", { name: "Bieguny" })
          .querySelector("[aria-hidden]"),
      ).toBeTruthy();
    });
  });

  describe("given ticked rows next to each other", () => {
    it("keeps a 4 px gap between the rows of a group", () => {
      setup({ selectedIds: ["a", "b"] });

      expect(
        screen.getByRole("group", { name: "Organizacje" }).className,
      ).toContain("gap-1");
    });
  });

  describe("when orientations are ticked and Gotowe pressed", () => {
    it("hands on the ticked ones, counted on the button", () => {
      const { onDone } = setup({ selectedIds: ["a"] });

      fireEvent.click(
        screen.getByRole("checkbox", { name: "Miasto pieszych" }),
      );
      fireEvent.click(screen.getByRole("button", { name: "Gotowe (2)" }));

      expect(onDone).toHaveBeenCalledWith(["a", "c"]);
    });
  });

  describe("when a search is typed or a kind is pressed", () => {
    it("narrows the list, and says so when nothing matches", () => {
      setup();

      fireEvent.change(
        screen.getByRole("searchbox", { name: "Szukaj orientacji" }),
        { target: { value: "miasto" } },
      );
      expect(
        screen
          .getAllByRole("checkbox")
          .map((box) => box.closest("label")?.textContent),
      ).toEqual([
        "Komitet Zielone Miasto",
        "Miasto pieszych",
        "Miasto kierowców",
      ]);

      fireEvent.click(screen.getByRole("button", { name: "Organizacje" }));
      expect(screen.getAllByRole("checkbox")).toHaveLength(1);

      fireEvent.change(
        screen.getByRole("searchbox", { name: "Szukaj orientacji" }),
        { target: { value: "xyz" } },
      );
      expect(screen.getByText("Nic nie pasuje do wyszukiwania.")).toBeTruthy();
    });
  });

  describe("in single mode", () => {
    it("offers radios, and a click picks and closes - no Gotowe", () => {
      const { onDone } = setup({ mode: "single" });

      fireEvent.click(screen.getByRole("radio", { name: "Miasto kierowców" }));

      expect(onDone).toHaveBeenCalledWith(["d"]);
      expect(screen.queryByRole("button", { name: /Gotowe/ })).toBeNull();
    });
  });

  describe("in single mode, when the current orientation is pressed again", () => {
    it("picks it and closes", () => {
      const { onDone } = setup({ mode: "single", selectedIds: ["d"] });

      fireEvent.click(screen.getByRole("radio", { name: "Miasto kierowców" }));

      expect(onDone).toHaveBeenCalledWith(["d"]);
    });
  });

  describe("when the close button is pressed", () => {
    it("closes", () => {
      const { onClose } = setup({ variant: "sheet" });

      fireEvent.click(screen.getByRole("button", { name: "Zamknij" }));

      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  describe("when it appears", () => {
    it("pops in as a popover, and slides up as a sheet", () => {
      setup();
      expect(screen.getByTestId("orientation-picker").className).toContain(
        "starting:scale-95",
      );
    });

    it("slides up from the bottom edge as a sheet", () => {
      setup({ variant: "sheet" });
      expect(screen.getByTestId("orientation-picker").className).toContain(
        "starting:translate-y-full",
      );
    });
  });

  describe("in single mode with a way to clear the pick", () => {
    it("offers Usuń orientację once one is picked, and clears it", () => {
      const onClear = vi.fn();

      setup({ mode: "single", selectedIds: ["c"], onClear, variant: "sheet" });
      fireEvent.click(screen.getByRole("button", { name: "Usuń orientację" }));

      expect(onClear).toHaveBeenCalledTimes(1);
    });

    it("keeps the button to its content in a popover", () => {
      setup({ mode: "single", selectedIds: ["c"], onClear: vi.fn() });

      expect(
        screen.getByRole("button", { name: "Usuń orientację" }).className,
      ).not.toContain("w-full");
    });

    it("offers nothing to clear while nothing is picked", () => {
      setup({ mode: "single", onClear: vi.fn() });

      expect(
        screen.queryByRole("button", { name: "Usuń orientację" }),
      ).toBeNull();
    });
  });
});

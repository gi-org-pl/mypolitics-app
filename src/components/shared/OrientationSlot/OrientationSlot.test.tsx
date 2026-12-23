import { act, fireEvent, screen } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { OrientationSlot } from "./OrientationSlot";

const investments = { id: "a", name: "Śmiałe inwestycje", color: "#D9762B" };
const committee = { id: "b", name: "Komitet Zielone Miasto", color: "#3E9B5B" };

const handlers = () => ({ onAdd: vi.fn(), onRemove: vi.fn() });

describe("<OrientationSlot />", () => {
  describe("given no orientations", () => {
    it("shows the wide add button, which opens the picker", () => {
      const props = handlers();

      renderWithI18n(
        <OrientationSlot
          orientations={[]}
          targetName="Zgadzam się"
          {...props}
        />,
      );
      fireEvent.click(
        screen.getByRole("button", { name: /Dodaj orientację: Zgadzam się/ }),
      );

      expect(props.onAdd).toHaveBeenCalledTimes(1);
    });
  });

  describe("given orientations", () => {
    it("shows a removable pill for each, then the round add button", () => {
      const props = handlers();

      renderWithI18n(
        <OrientationSlot orientations={[investments, committee]} {...props} />,
      );
      fireEvent.click(
        screen.getByRole("button", { name: "Usuń: Komitet Zielone Miasto" }),
      );

      expect(props.onRemove).toHaveBeenCalledWith("b");
      expect(
        screen.getByRole("button", { name: "Dodaj orientację" }),
      ).toBeTruthy();
    });
  });

  describe("in single mode with an orientation", () => {
    it("offers no add button", () => {
      renderWithI18n(
        <OrientationSlot
          orientations={[investments]}
          isSingle
          {...handlers()}
        />,
      );

      expect(
        screen.queryByRole("button", { name: /Dodaj orientację/ }),
      ).toBeNull();
    });
  });

  describe("while a pill is dragged over it", () => {
    it("is marked as a drop target", () => {
      renderWithI18n(
        <OrientationSlot orientations={[]} isDropTarget {...handlers()} />,
      );

      expect(
        screen.getByTestId("orientation-slot").getAttribute("data-drop-target"),
      ).toBe("true");
      expect(
        screen.getByRole("button", { name: /Dodaj orientację/ }).className,
      ).toContain("border-gi-primary");
    });

    it("outlines a full single slot, which has no plus to mark", () => {
      renderWithI18n(
        <OrientationSlot
          orientations={[investments]}
          isSingle
          isDropTarget
          {...handlers()}
        />,
      );

      expect(screen.getByTestId("orientation-slot").className).toContain(
        "outline-dashed",
      );
    });
  });

  describe("compact", () => {
    it("is one round button that opens the picker", () => {
      const props = handlers();

      renderWithI18n(
        <OrientationSlot
          orientations={[investments]}
          isCompact
          isSingle
          {...props}
        />,
      );
      fireEvent.click(
        screen.getByRole("button", {
          name: "Zmień orientację: Śmiałe inwestycje",
        }),
      );

      expect(props.onAdd).toHaveBeenCalledTimes(1);
      expect(screen.queryByTestId("orientation-slot")).toBeNull();
    });
  });

  describe("compact, holding several (a module's settings)", () => {
    it("is a wrapping row of round avatars and a round plus, all opening the picker", () => {
      const props = handlers();

      renderWithI18n(
        <OrientationSlot
          orientations={[investments, committee]}
          isCompact
          targetName="Ranking"
          {...props}
        />,
      );
      fireEvent.click(
        screen.getByRole("button", {
          name: "Zmień orientację: Śmiałe inwestycje",
        }),
      );
      fireEvent.click(
        screen.getByRole("button", { name: "Dodaj orientację: Ranking" }),
      );

      expect(screen.getByTestId("orientation-slot").className).toContain(
        "flex-wrap",
      );
      expect(screen.getAllByTestId("orientation-avatar")).toHaveLength(2);
      expect(props.onAdd).toHaveBeenCalledTimes(2);
    });
  });

  describe("stacked, at the end of an axis", () => {
    it("is a column at that edge with a round plus, also while empty", () => {
      renderWithI18n(
        <OrientationSlot
          orientations={[]}
          isStacked
          align="end"
          targetName="Góra"
          {...handlers()}
        />,
      );

      expect(screen.getByTestId("orientation-slot").className).toContain(
        "items-end",
      );
      expect(
        screen.getByRole("button", { name: "Dodaj orientację: Góra" }),
      ).toBeTruthy();
      expect(screen.queryByText("Orientacja")).toBeNull();
    });

    it("on a phone shows a round avatar for each and the round plus, all opening the picker", () => {
      const props = handlers();

      renderWithI18n(
        <OrientationSlot
          orientations={[investments, committee]}
          isStacked
          isCompact
          targetName="Dół"
          {...props}
        />,
      );
      fireEvent.click(
        screen.getByRole("button", {
          name: "Zmień orientację: Komitet Zielone Miasto",
        }),
      );
      fireEvent.click(
        screen.getByRole("button", { name: "Dodaj orientację: Dół" }),
      );

      expect(screen.getAllByTestId("orientation-avatar")).toHaveLength(2);
      expect(props.onAdd).toHaveBeenCalledTimes(2);
    });

    it("on a phone marks the plus while a pill is over it", () => {
      renderWithI18n(
        <OrientationSlot
          orientations={[investments]}
          isStacked
          isCompact
          isDropTarget
          {...handlers()}
        />,
      );

      expect(
        screen.getByRole("button", { name: "Dodaj orientację" }).className,
      ).toContain("border-gi-primary");
    });
  });

  describe("when a pill is taken off", () => {
    const Slot = () => {
      const [orientations, setOrientations] = useState([
        investments,
        committee,
      ]);

      return (
        <OrientationSlot
          orientations={orientations}
          onAdd={vi.fn()}
          onRemove={(id) =>
            setOrientations(orientations.filter((each) => each.id !== id))
          }
        />
      );
    };

    const takeOff = (name: string) => {
      const button = screen.getByRole("button", { name: `Usuń: ${name}` });

      act(() => button.focus());
      fireEvent.click(button);
    };

    it("moves the focus to the pill beside it, and to the plus after the last one", () => {
      renderWithI18n(<Slot />);

      takeOff(investments.name);
      expect(
        screen.getByRole("button", { name: `Usuń: ${committee.name}` }),
      ).toHaveFocus();

      takeOff(committee.name);
      expect(
        screen.getByRole("button", { name: /Dodaj orientację/ }),
      ).toHaveFocus();
    });
  });
});

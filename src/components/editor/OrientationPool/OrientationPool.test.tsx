import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { OrientationGroup } from "@/types/orientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { OrientationPool } from "./OrientationPool";

const GROUPS: OrientationGroup[] = [
  {
    id: "organisation",
    label: "Organizacje",
    orientations: [
      { id: "a", name: "Komitet Zielone Miasto", color: "#3E9B5B" },
      { id: "b", name: "Komitet Rozsądny Budżet", color: "#B5523B" },
      { id: "c", name: "Lista Mieszkańców", color: "#3B6FB5" },
    ],
  },
  {
    id: "idea",
    label: "Idee",
    orientations: [
      { id: "d", name: "Zieleń w mieście", color: "#3E9B5B" },
      { id: "e", name: "Wolny rynek", color: "#3B6FB5" },
    ],
  },
  {
    id: "pole",
    label: "Bieguny",
    orientations: [
      { id: "f", name: "Miasto pieszych", color: "#3E9B5B" },
      { id: "g", name: "Miasto kierowców", color: "#5C6BC0" },
    ],
  },
];

describe("<OrientationPool />", () => {
  describe("given orientations of three kinds", () => {
    it("counts them and shows only the kinds passed in, each with its pills", () => {
      renderWithI18n(<OrientationPool groups={GROUPS} onCreate={vi.fn()} />);

      expect(
        screen.getByRole("region", { name: "Orientacje" }).textContent,
      ).toContain("Orientacje7");
      expect(
        screen
          .getAllByRole("button", { expanded: true })
          .map(({ textContent }) => textContent),
      ).toEqual(["Organizacje3", "Idee2", "Bieguny2"]);
      expect(screen.getAllByRole("listitem")).toHaveLength(7);
    });
  });

  describe("when + Nowa is pressed", () => {
    it("opens the orientation form", () => {
      const onCreate = vi.fn();

      renderWithI18n(
        <OrientationPool
          groups={GROUPS}
          title={<span>Termin</span>}
          onCreate={onCreate}
        />,
      );
      fireEvent.click(screen.getByRole("button", { name: "Nowa" }));

      expect(onCreate).toHaveBeenCalledTimes(1);
      expect(screen.getByRole("heading").textContent).toBe("Termin");
    });
  });

  describe("when a pill is pressed", () => {
    it("opens its orientation", () => {
      const onOpen = vi.fn();

      renderWithI18n(
        <OrientationPool groups={GROUPS} onCreate={vi.fn()} onOpen={onOpen} />,
      );
      fireEvent.click(screen.getByLabelText("Przeciągnij: Wolny rynek"));

      expect(onOpen).toHaveBeenCalledWith("e");
    });
  });

  describe("when a search is typed", () => {
    it("filters the pills by name in every group, and says so when nothing matches", () => {
      renderWithI18n(
        <OrientationPool
          groups={GROUPS}
          defaultCollapsedIds={["pole"]}
          onCreate={vi.fn()}
        />,
      );

      fireEvent.change(
        screen.getByRole("searchbox", { name: "Szukaj orientacji" }),
        { target: { value: "miast" } },
      );
      expect(
        screen.getAllByRole("listitem").map(({ textContent }) => textContent),
      ).toEqual([
        "Komitet Zielone Miasto",
        "Miasto pieszych",
        "Miasto kierowców",
      ]);

      fireEvent.change(
        screen.getByRole("searchbox", { name: "Szukaj orientacji" }),
        { target: { value: "xyz" } },
      );
      expect(screen.getByText("Nic nie pasuje do wyszukiwania.")).toBeTruthy();
    });
  });

  describe("when a group head is pressed", () => {
    it("collapses that group", () => {
      renderWithI18n(<OrientationPool groups={GROUPS} onCreate={vi.fn()} />);

      fireEvent.click(screen.getByRole("button", { name: /Idee/ }));

      expect(screen.getAllByRole("listitem")).toHaveLength(5);
    });
  });

  describe("given no orientations", () => {
    it("says what orientations are and offers the first one instead of a search", () => {
      const onCreate = vi.fn();

      renderWithI18n(<OrientationPool groups={[]} onCreate={onCreate} />);
      fireEvent.click(screen.getByRole("button", { name: "Dodaj orientację" }));

      expect(screen.getByText("Brak orientacji")).toBeVisible();
      expect(screen.queryByRole("button", { name: "Nowa" })).toBeNull();
      expect(screen.queryByText("0")).toBeNull();
      expect(screen.queryByRole("searchbox")).toBeNull();
      expect(onCreate).toHaveBeenCalledTimes(1);
    });
  });
});

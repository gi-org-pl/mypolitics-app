import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { OrientationChoice } from "@/types/comparison";
import type { Orientation } from "@/types/orientation";
import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { exampleOrientations } from "../../ResultsComparison.fixtures";
import { OrientationList } from "./OrientationList";
import type { OrientationListProps } from "./OrientationList.types";

const renderList = (props: Partial<OrientationListProps> = {}) => {
  const onPick = vi.fn();

  renderWithI18n(
    <OrientationList
      orientations={exampleOrientations}
      onPick={onPick}
      {...props}
    />,
  );

  return { onPick };
};

const getSearch = () =>
  screen.getByRole("searchbox", { name: "Szukaj po nazwie" });

const getNames = () =>
  screen.queryAllByRole("listitem").map((item) => item.textContent);

const search = (text: string) =>
  fireEvent.change(getSearch(), { target: { value: text } });

describe("<OrientationList />", () => {
  describe("given the offered orientations", () => {
    it("lists them in the order given, each as a control named by it", () => {
      renderList();

      expect(getNames()).toEqual([
        "Progresywizm",
        "Tradycjonalizm",
        "Interwencjonizm",
        "Wolny rynek",
      ]);
      expect(screen.getByRole("button", { name: "Wolny rynek" })).toBeEnabled();
    });

    it("shows an empty search field over the list", () => {
      renderList();

      expect(getSearch()).toHaveValue("");
      expect(getSearch()).toHaveAttribute("placeholder", "Szukaj po nazwie");
    });
  });

  describe("given the quiz's own names of the groups", () => {
    it("heads the group by its own name, not by its type", () => {
      renderList({ groupLabels: { ideology: "Poglądy" } });

      expect(screen.getByRole("region", { name: "Poglądy" })).toBeVisible();
      expect(screen.queryByRole("region", { name: "Ideologie" })).toBeNull();
    });
  });

  describe("when a name is searched for", () => {
    it("narrows the list to the orientations whose name contains it", () => {
      renderList();

      search("izm");

      expect(getNames()).toEqual([
        "Progresywizm",
        "Tradycjonalizm",
        "Interwencjonizm",
      ]);
    });

    it("ignores letter case", () => {
      renderList();

      search("WOLNY");

      expect(getNames()).toEqual(["Wolny rynek"]);
    });

    it("ignores the space around what was typed", () => {
      renderList();

      search("  rynek ");

      expect(getNames()).toEqual(["Wolny rynek"]);
    });

    it("lists nothing when no name contains it, and says so", () => {
      renderList();

      search("konserwatyzm");

      expect(getNames()).toEqual([]);
      expect(screen.getByRole("status")).toHaveTextContent(
        "Nic nie pasuje do wyszukiwania.",
      );
    });

    it("says nothing while something is listed", () => {
      renderList();

      search("rynek");

      expect(screen.getByRole("status")).toBeEmptyDOMElement();
    });

    it("lists everything again when the search is cleared", () => {
      renderList();

      search("rynek");
      search("");

      expect(getNames()).toHaveLength(exampleOrientations.length);
      expect(screen.getByRole("status")).toBeEmptyDOMElement();
    });
  });

  describe("when an orientation is pressed", () => {
    it("says which one was picked", () => {
      const { onPick } = renderList();

      fireEvent.click(screen.getByRole("button", { name: "Interwencjonizm" }));

      expect(onPick).toHaveBeenCalledExactlyOnceWith("interventionism");
    });

    it("picks one of a narrowed list as well", () => {
      const { onPick } = renderList();

      search("trad");
      fireEvent.click(screen.getByRole("button", { name: "Tradycjonalizm" }));

      expect(onPick).toHaveBeenCalledExactlyOnceWith("traditionalism");
    });
  });

  describe("given the choices with their agreement", () => {
    const FULL = { answered: 10, total: 10, share: 1 };
    const toChoice = (
      id: string,
      type: Orientation["type"],
      score?: number,
    ): OrientationChoice => ({
      orientation: createOrientation(id, `Orientacja ${id}`, { type }),
      score,
      coverage: FULL,
    });
    // In the order of the quiz: the parties first, though an ideology holds
    // the best agreement.
    const choices = [
      toChoice("P1", "party", 20),
      toChoice("I1", "ideology", 50),
      toChoice("P2", "party", 70),
      toChoice("I2", "ideology", 95),
      toChoice("P3", "party"),
    ];
    const renderChoices = () =>
      renderList({
        orientations: choices.map(({ orientation }) => orientation),
        choices,
      });
    const getGroups = () =>
      screen
        .getAllByRole("region")
        .map((group) => group.getAttribute("aria-label"));

    it("keeps the groups in the order of the quiz, whatever the agreement", () => {
      renderChoices();

      expect(getGroups()).toEqual(["Partie", "Ideologie"]);
    });

    it("lists the closest first within each group, those without a score last", () => {
      renderChoices();

      expect(getNames()).toEqual([
        "Orientacja P270%",
        "Orientacja P120%",
        "Orientacja P3",
        "Orientacja I295%",
        "Orientacja I150%",
      ]);
    });

    it("keeps the order of the groups while a search narrows them", () => {
      renderChoices();

      search("2");

      expect(getGroups()).toEqual(["Partie", "Ideologie"]);
      expect(getNames()).toEqual(["Orientacja P270%", "Orientacja I295%"]);
    });
  });

  describe("given no orientation", () => {
    it("lists nothing", () => {
      renderList({ orientations: [] });

      expect(getNames()).toEqual([]);
      expect(getSearch()).toBeVisible();
      expect(screen.getByRole("status")).toBeEmptyDOMElement();
    });
  });
});

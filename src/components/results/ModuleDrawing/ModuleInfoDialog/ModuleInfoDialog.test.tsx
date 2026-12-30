import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { RESULT_MODULE_GLOSSARY_ENTRY } from "@/constants/glossary";
import type { DrawnModuleType, ResolvedModule } from "@/types/results";
import { findGlossaryEntry } from "@/utils/glossary/findGlossaryEntry";
import { findModule } from "@/utils/result-modules/resolvedModules.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { ModuleInfoDialog } from "./ModuleInfoDialog";

// Two types with a scene, one of them with nothing to change, and the others
// without, whatever scenes there are.
vi.mock("./ModuleInfoDialog.constants", () => ({
  MODULE_SCENES: {
    nolan_chart: ({ module }: { module: ResolvedModule }) => (
      <p>Scena modułu {module.title}</p>
    ),
    traits: () => <p>Scena bez zmian</p>,
  },
  STILL_SCENE_TYPES: new Set(["traits"]),
}));

const DESCRIPTION =
  "W quizie tożsamościowym nie dopasowujemy partii do Twoich wyników według odpowiedzi.";

const RANKING_EXPLANATION =
  "Lista możliwych wyników quizu. Kolejność nie mówi, który pasuje najlepiej.";

const explanationOf = (type: DrawnModuleType) => {
  const entry = findGlossaryEntry(RESULT_MODULE_GLOSSARY_ENTRY[type]);

  return entry ? i18n._(entry.text) : "";
};

interface ModuleOptions
  extends Partial<Pick<ResolvedModule, "title" | "description">> {
  type?: DrawnModuleType;
}

const createModule = ({
  type = "horizontal_bar",
  ...texts
}: ModuleOptions = {}): ResolvedModule => ({
  ...findModule(type),
  title: "Partie",
  description: DESCRIPTION,
  ...texts,
});

const renderDialog = ({
  isOpen = true,
  ...module
}: ModuleOptions & { isOpen?: boolean } = {}) => {
  const onClose = vi.fn();

  renderWithI18n(
    <ModuleInfoDialog
      module={createModule(module)}
      isOpen={isOpen}
      onClose={onClose}
    />,
  );

  return { onClose };
};

describe("<ModuleInfoDialog />", () => {
  describe("given it is open", () => {
    it("renders a dialog named after the title of the module", () => {
      renderDialog();

      expect(
        screen.getByRole("dialog", { name: "Partie" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("heading", { name: "Partie" }),
      ).toBeInTheDocument();
    });

    it("explains the module type first, then shows the author's description", () => {
      renderDialog();

      const explanation = screen.getByText(RANKING_EXPLANATION);

      expect(explanation).toBeVisible();
      expect(screen.getByText(DESCRIPTION)).toBeVisible();
      expect(
        explanation.compareDocumentPosition(screen.getByText(DESCRIPTION)) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    });

    it("is described by both texts", () => {
      renderDialog();

      expect(screen.getByRole("dialog")).toHaveAccessibleDescription(
        `${RANKING_EXPLANATION} ${DESCRIPTION}`,
      );
    });

    it("draws the description in a grey that is readable on the card", () => {
      renderDialog();

      expect(screen.getByText(DESCRIPTION)).toHaveClass("text-gi-dark-gray");
      expect(screen.getByText(DESCRIPTION)).not.toHaveClass("text-gi-gray");
    });

    it("draws the title and the description as text, never as markup", () => {
      renderDialog({
        title: "<b>Partie</b>",
        description: '<img src="x" alt="obrazek"> opis',
      });

      expect(
        screen.getByRole("dialog", { name: "<b>Partie</b>" }),
      ).toBeInTheDocument();
      expect(
        screen.getByText('<img src="x" alt="obrazek"> opis'),
      ).toBeInTheDocument();
      expect(screen.queryByRole("img")).not.toBeInTheDocument();
    });

    it("keeps the line breaks of the description", () => {
      renderDialog({ description: "Pierwszy wiersz.\nDrugi wiersz." });

      expect(
        screen.getByText(/Pierwszy wiersz\.\s+Drugi wiersz\./),
      ).toHaveClass("whitespace-pre-line");
    });

    it("renders in the body, so no ancestor can cut it off", () => {
      renderDialog();

      expect(screen.getByRole("dialog").parentElement?.parentElement).toBe(
        document.body,
      );
    });

    it("moves focus into the dialog", () => {
      renderDialog();

      expect(screen.getByRole("dialog")).toContainElement(
        document.activeElement as HTMLElement,
      );
    });
  });

  describe("given the type of the module", () => {
    it("shows the illustration of that type above the description", () => {
      renderDialog();

      const illustration = screen.getByTestId("module-illustration");

      expect(screen.getByRole("dialog")).toContainElement(illustration);
      expect(illustration.parentElement).toHaveClass(
        "rounded-2xl",
        "bg-gi-light-gray",
        "p-4",
        "empty:hidden",
      );
      expect(
        within(illustration).getByRole("list", {
          name: "Ranking: paski od najbliższej do najdalszej orientacji.",
        }),
      ).toBeInTheDocument();
      expect(
        illustration.compareDocumentPosition(screen.getByText(DESCRIPTION)) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    });

    it("plays the illustration once when it opens, and again when it opens again", () => {
      vi.useFakeTimers();
      stubReducedMotion(false);
      const fills = () =>
        screen
          .getAllByTestId("universal-axis-fill-start")
          .map((fill) => fill.style.width);
      const dialog = (isOpen: boolean) => (
        <I18nProvider i18n={i18n}>
          <ModuleInfoDialog
            module={createModule()}
            isOpen={isOpen}
            onClose={vi.fn()}
          />
        </I18nProvider>
      );

      try {
        const { rerender } = render(dialog(true));

        expect(fills()).toEqual(["0%", "0%", "0%"]);
        act(() => {
          vi.advanceTimersByTime(10_000);
        });
        expect(fills()).toEqual(["85%", "60%", "35%"]);

        rerender(dialog(false));
        rerender(dialog(true));

        expect(fills()).toEqual(["0%", "0%", "0%"]);
      } finally {
        vi.useRealTimers();
        vi.unstubAllGlobals();
      }
    });

    it.each([
      "single_axis",
      "double_axis",
      "multi_axis",
      "archetype",
      "traits",
    ] as const)("explains the type in the glossary's words: %s", (type) => {
      renderDialog({ type, description: undefined });

      expect(explanationOf(type)).not.toBe("");
      expect(screen.getByRole("dialog")).toHaveAccessibleDescription(
        explanationOf(type),
      );
    });
  });

  describe("given a type with a scene", () => {
    it("draws the scene of the module in a wide dialog, and explains the type to a screen reader alone", () => {
      renderDialog({ type: "nolan_chart", title: "Kompas" });

      expect(screen.getByText("Scena modułu Kompas")).toBeVisible();
      expect(screen.queryByTestId("module-illustration")).toBeNull();
      expect(screen.getByRole("dialog")).toHaveClass("md:w-208");
      expect(screen.getByRole("dialog")).toHaveAccessibleDescription(
        explanationOf("nolan_chart"),
      );
      expect(screen.getByText(explanationOf("nolan_chart"))).not.toBeVisible();
    });

    it("keeps room for the way back only where something can be changed", () => {
      renderDialog({ type: "nolan_chart", title: "Kompas" });
      renderDialog({ type: "traits", title: "Cechy" });

      expect(screen.getByRole("dialog", { name: "Kompas" })).toHaveClass(
        "md:pb-21",
      );
      expect(screen.getByRole("dialog", { name: "Cechy" })).not.toHaveClass(
        "md:pb-21",
      );
    });
  });

  describe("given no description from the author, or a blank one", () => {
    it.each([
      ["none", undefined],
      ["only spaces", "  "],
    ])("shows the explanation of the type alone: %s", (_, description) => {
      renderDialog({ description });

      expect(screen.getByRole("dialog")).toHaveAccessibleDescription(
        RANKING_EXPLANATION,
      );
    });
  });

  describe("given a module with no title, or a blank one", () => {
    it.each([
      ["none", undefined],
      ["only spaces", "  "],
    ])('is named "Informacje": %s', (_, title) => {
      renderDialog({ title });

      expect(
        screen.getByRole("dialog", { name: "Informacje" }),
      ).toBeInTheDocument();
    });
  });

  describe("given it is closed", () => {
    it("renders nothing", () => {
      renderDialog({ isOpen: false });

      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      expect(screen.queryByText(DESCRIPTION)).not.toBeInTheDocument();
    });
  });

  describe("given its corner button", () => {
    it("is the one way out, named in Polish", () => {
      renderDialog();

      expect(screen.getAllByRole("button", { name: /zamknij/i })).toEqual([
        screen.getByRole("button", { name: "Zamknij okno" }),
      ]);
    });
  });

  describe("when the corner button is pressed", () => {
    it("calls onClose", () => {
      const { onClose } = renderDialog();

      fireEvent.click(screen.getByRole("button", { name: "Zamknij okno" }));

      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  describe("when Escape is pressed", () => {
    it("calls onClose", () => {
      const { onClose } = renderDialog();

      fireEvent.keyDown(document, { key: "Escape" });

      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  describe("when the overlay is pressed", () => {
    it("calls onClose", () => {
      const { onClose } = renderDialog();

      fireEvent.click(screen.getByRole("dialog").parentElement as HTMLElement);

      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  describe("when the dialog itself is pressed", () => {
    it("does not call onClose", () => {
      const { onClose } = renderDialog();

      fireEvent.click(screen.getByRole("dialog"));

      expect(onClose).not.toHaveBeenCalled();
    });
  });
});

import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuestionCard } from "./QuestionCard";
import {
  QUESTION_CATEGORIES,
  QUESTIONS,
  QuestionCardList,
} from "./QuestionCard.fixtures";
import type { QuestionCardProps } from "./QuestionCard.types";

const renderCard = (props: Partial<QuestionCardProps> = {}) => {
  const handlers = {
    renderPanel: vi.fn((panel: string) => <p>Panel: {panel}</p>),
    onExpandedChange: vi.fn(),
    onTabChange: vi.fn(),
    onTextChange: vi.fn(),
    onExplanationChange: vi.fn(),
    onCategoryChange: vi.fn(),
    onDuplicate: vi.fn(),
    onDelete: vi.fn(),
  };

  renderWithI18n(
    <QuestionCard
      question={QUESTIONS[0]}
      categories={QUESTION_CATEGORIES}
      isExpanded={false}
      tab="answers"
      {...handlers}
      {...props}
    />,
  );

  return handlers;
};

const card = (name: string) => screen.getByRole("group", { name });

describe("<QuestionCard />", () => {
  describe("given a closed card", () => {
    it("shows 'Pytanie n', the category pill, ⋯ and the text, and no sub-tabs", () => {
      const { renderPanel } = renderCard();

      expect(card("Pytanie 1").getAttribute("data-editor-entity")).toBe("q1");
      expect(
        screen
          .getByRole("button", { name: "Pytanie 1" })
          .getAttribute("aria-expanded"),
      ).toBe("false");
      expect(
        screen.getByRole("button", { name: "Kategoria pytania 1: Transport" }),
      ).toBeTruthy();
      expect(
        screen.getByRole("button", { name: "Więcej: pytanie 1" }),
      ).toBeTruthy();
      expect(
        (
          screen.getByRole("textbox", {
            name: "Treść pytania",
          }) as HTMLTextAreaElement
        ).value,
      ).toBe(QUESTIONS[0].text);
      expect(screen.queryByRole("tablist")).toBeNull();
      expect(renderPanel).not.toHaveBeenCalled();
    });
  });

  describe("when 'Pytanie n' is pressed", () => {
    it("asks to open a closed card and to close an open one", () => {
      const closed = renderCard();

      fireEvent.click(screen.getByRole("button", { name: "Pytanie 1" }));
      expect(closed.onExpandedChange).toHaveBeenCalledWith(true);
    });

    it("asks to close an open card", () => {
      const open = renderCard({ isExpanded: true });

      fireEvent.click(screen.getByRole("button", { name: "Pytanie 1" }));
      expect(open.onExpandedChange).toHaveBeenCalledWith(false);
    });
  });

  describe("when the text of a closed card takes the focus", () => {
    it("opens the card", () => {
      const { onExpandedChange } = renderCard();

      fireEvent.focus(screen.getByRole("textbox", { name: "Treść pytania" }));

      expect(onExpandedChange).toHaveBeenCalledWith(true);
    });
  });

  describe("when the text of an open card takes the focus", () => {
    it("leaves it open", () => {
      const { onExpandedChange } = renderCard({ isExpanded: true });

      fireEvent.focus(screen.getByRole("textbox", { name: "Treść pytania" }));

      expect(onExpandedChange).not.toHaveBeenCalled();
    });
  });

  describe("when the text is typed", () => {
    it("passes it on", () => {
      const { onTextChange } = renderCard();

      fireEvent.change(screen.getByRole("textbox", { name: "Treść pytania" }), {
        target: { value: "Nowa treść" },
      });

      expect(onTextChange).toHaveBeenCalledWith("Nowa treść");
    });
  });

  describe("given an open card", () => {
    it("has the sub-tabs, controlled by 'Pytanie n', and the list's panel", () => {
      const { renderPanel } = renderCard({ isExpanded: true, tab: "matching" });
      const toggle = screen.getByRole("button", { name: "Pytanie 1" });
      const tabs = screen.getByRole("tablist", { name: "Części pytania 1" });

      expect(toggle.getAttribute("aria-expanded")).toBe("true");
      expect(
        document
          .getElementById(toggle.getAttribute("aria-controls") ?? "")
          ?.contains(tabs),
      ).toBe(true);
      expect(renderPanel).toHaveBeenCalledWith("matching");
      expect(screen.getByText("Panel: matching")).toBeTruthy();
    });

    it("reports the sub-tab pressed and the explanation typed", () => {
      const { onTabChange, onExplanationChange } = renderCard({
        isExpanded: true,
        tab: "explanation",
      });

      fireEvent.click(screen.getByRole("tab", { name: "Odpowiedzi" }));
      fireEvent.change(
        screen.getByRole("textbox", {
          name: "Wyjaśnienie pod pytaniem (opcjonalnie)",
        }),
        { target: { value: "Dla kogo" } },
      );

      expect(onTabChange).toHaveBeenCalledWith("answers");
      expect(onExplanationChange).toHaveBeenCalledWith("Dla kogo");
    });
  });

  describe("given items of its own in 'Do uzupełnienia'", () => {
    it("shows each on the red band and has a red edge while closed", () => {
      renderCard({ issues: ["Wpisz treść pytania"] });

      expect(
        screen.getByText("Wpisz treść pytania", { selector: "span" }),
      ).toBeTruthy();
      expect(card("Pytanie 1").className).toContain("border-gi-red/40");
    });

    it("keeps the primary edge of an open card", () => {
      renderCard({ issues: ["Wpisz treść pytania"], isExpanded: true });

      expect(card("Pytanie 1").className).toContain("border-gi-primary");
      expect(card("Pytanie 1").className).not.toContain("border-gi-red/40");
    });
  });

  describe("when another category is picked on the pill", () => {
    it("moves the question there", () => {
      const { onCategoryChange } = renderCard();

      fireEvent.click(
        screen.getByRole("button", { name: "Kategoria pytania 1: Transport" }),
      );
      fireEvent.click(screen.getByRole("menuitemradio", { name: "Finanse" }));

      expect(onCategoryChange).toHaveBeenCalledWith("finance");
    });
  });

  describe("when 'Przenieś do kategorii' is picked in the menu", () => {
    it("opens the list of the category pill", () => {
      renderCard();

      fireEvent.click(
        screen.getByRole("button", { name: "Więcej: pytanie 1" }),
      );
      fireEvent.click(
        screen.getByRole("menuitem", { name: "Przenieś do kategorii" }),
      );

      expect(
        screen.getByRole("menu", { name: "Kategoria pytania 1" }),
      ).toBeTruthy();
      expect(screen.queryByRole("menu", { name: "Pytanie 1" })).toBeNull();
    });
  });

  describe("when 'Duplikuj pytanie' is picked", () => {
    it("asks for a copy", () => {
      const { onDuplicate } = renderCard();

      fireEvent.click(
        screen.getByRole("button", { name: "Więcej: pytanie 1" }),
      );
      fireEvent.click(
        screen.getByRole("menuitem", { name: "Duplikuj pytanie" }),
      );

      expect(onDuplicate).toHaveBeenCalledTimes(1);
    });
  });

  describe("when 'Usuń pytanie' is picked", () => {
    it("asks for the confirmation, naming the question, its text and answers", () => {
      const { onDelete } = renderCard();

      fireEvent.click(
        screen.getByRole("button", { name: "Więcej: pytanie 1" }),
      );
      fireEvent.click(screen.getByRole("menuitem", { name: "Usuń pytanie" }));

      const dialog = screen.getByRole("dialog", { name: "Usunąć pytanie 1?" });

      expect(dialog.textContent).toContain(
        "„Centrum miasta powinno być zamknięte dla samochodów w weekendy.” Zniknie razem z 4 odpowiedziami i ich dopasowaniem.",
      );
      expect(onDelete).not.toHaveBeenCalled();
    });

    it("keeps the question when the confirmation is cancelled", () => {
      const { onDelete } = renderCard();

      fireEvent.click(
        screen.getByRole("button", { name: "Więcej: pytanie 1" }),
      );
      fireEvent.click(screen.getByRole("menuitem", { name: "Usuń pytanie" }));
      fireEvent.click(screen.getByRole("button", { name: "Anuluj" }));

      expect(onDelete).not.toHaveBeenCalled();
    });
  });

  describe("given a quiz without categories", () => {
    it("has no category pill and nothing to move to", () => {
      renderCard({ categories: [] });

      fireEvent.click(
        screen.getByRole("button", { name: "Więcej: pytanie 1" }),
      );

      expect(screen.queryByRole("button", { name: /^Kategoria/ })).toBeNull();
      expect(
        screen.queryByRole("menuitem", { name: "Przenieś do kategorii" }),
      ).toBeNull();
    });
  });

  describe("given a quiz in review", () => {
    it("is dimmed, opens, and changes nothing", () => {
      renderCard({
        isReadOnly: true,
        isExpanded: true,
        controls: {
          setNodeRef: vi.fn(),
          style: {},
          handleProps: { "aria-label": "Przesuń: pytanie 1", ref: vi.fn() },
          isDragging: false,
        },
      });

      expect(card("Pytanie 1").className).toContain(
        "opacity-[var(--editor-read-only-opacity,0.55)]",
      );
      expect(
        screen.queryByRole("button", { name: "Więcej: pytanie 1" }),
      ).toBeNull();
      expect(
        screen.queryByRole("button", { name: "Przesuń: pytanie 1" }),
      ).toBeNull();
      expect(
        (
          screen.getByRole("button", {
            name: "Kategoria pytania 1: Transport",
          }) as HTMLButtonElement
        ).disabled,
      ).toBe(true);
      expect(
        (
          screen.getByRole("textbox", {
            name: "Treść pytania",
          }) as HTMLTextAreaElement
        ).readOnly,
      ).toBe(true);
      expect(screen.getByRole("tabpanel").hasAttribute("inert")).toBe(true);
    });
  });

  describe("given the sortable list's controls", () => {
    it("takes its node, its style and the grip, and dims while dragged", () => {
      const setNodeRef = vi.fn();

      renderCard({
        controls: {
          setNodeRef,
          style: { transform: "translateY(4px)" },
          handleProps: { "aria-label": "Przesuń: pytanie 1", ref: vi.fn() },
          isDragging: true,
        },
      });

      expect(setNodeRef).toHaveBeenCalledWith(card("Pytanie 1"));
      expect(card("Pytanie 1").style.transform).toBe("translateY(4px)");
      expect(card("Pytanie 1").className).toContain("opacity-40");
      expect(
        screen.getByRole("button", { name: "Przesuń: pytanie 1" }),
      ).toBeTruthy();
    });
  });

  describe("given the list of Pytania", () => {
    it("Only one card is expanded at a time", () => {
      renderWithI18n(<QuestionCardList initialExpandedId="q3" />);

      fireEvent.click(screen.getByRole("button", { name: "Pytanie 1" }));

      expect(within(card("Pytanie 1")).queryByRole("tablist")).not.toBeNull();
      expect(within(card("Pytanie 3")).queryByRole("tablist")).toBeNull();
      expect(screen.getAllByRole("tablist")).toHaveLength(1);

      fireEvent.focus(
        within(card("Pytanie 2")).getByRole("textbox", {
          name: "Treść pytania",
        }),
      );

      expect(within(card("Pytanie 1")).queryByRole("tablist")).toBeNull();
      expect(screen.getAllByRole("tablist")).toHaveLength(1);
    });
  });
});

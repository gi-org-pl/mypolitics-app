import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { EDITOR_ENTITY_ATTRIBUTE } from "@/constants/editor";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { CANVAS_SURVEY } from "../ResultModuleCanvas.fixtures";
import type { CanvasEntry } from "../ResultModuleCanvas.types";
import { getCanvasModules } from "../utils/getCanvasModules";
import { CanvasModule } from "./CanvasModule";

const [drawn] = getCanvasModules(CANVAS_SURVEY).start;

const entry = (patch: Partial<CanvasEntry> = {}): CanvasEntry => ({
  ...drawn,
  description: {
    typeName: "Ranking",
    name: "Ranking",
    hasTitleField: true,
    notice: "Brakuje: wybierz orientacje",
    emptyText: "Brak orientacji",
  },
  hasIssue: false,
  ...patch,
});

const renderModule = (item: CanvasEntry, isDragging = false) =>
  renderWithI18n(
    <CanvasModule
      item={item}
      isSelected={false}
      controls={{
        setNodeRef: vi.fn(),
        style: {},
        handleProps: { ref: vi.fn() },
        isDragging,
      }}
      onSelect={vi.fn()}
      onTitleChange={vi.fn()}
    />,
  );

describe("<CanvasModule />", () => {
  describe("given a module the sample result draws", () => {
    it("draws it with the grip, the title field and the gear, marked as its entity", () => {
      const { container } = renderModule(entry());

      expect(
        container.querySelector(
          `[${EDITOR_ENTITY_ATTRIBUTE}="${drawn.module.id}"]`,
        ),
      ).toBe(screen.getByRole("group", { name: "Ranking" }));
      expect(
        screen.getByRole("button", { name: "Przenieś moduł: Ranking" }),
      ).toBeTruthy();
      expect(
        screen.getByRole("textbox", { name: "Tytuł modułu" }),
      ).toBeTruthy();
      expect(
        screen.getByRole("button", { name: "Ustawienia modułu: Ranking" }),
      ).toBeTruthy();
      expect(screen.queryByText("Brak orientacji")).toBeNull();
    });
  });

  describe("given a module that points at nothing", () => {
    it("draws its type as the title and what it lacks, with the notice when listed", () => {
      renderModule(
        entry({
          resolved: undefined,
          hasIssue: true,
          description: { ...entry().description, hasTitleField: false },
        }),
      );

      expect(screen.getByRole("heading", { name: "Ranking" })).toBeTruthy();
      expect(screen.getByText("Brak orientacji")).toBeTruthy();
      expect(screen.getByText("Brakuje: wybierz orientacje")).toBeTruthy();
    });
  });

  describe("while it is dragged", () => {
    it("is dimmed in its place", () => {
      const { container } = renderModule(entry(), true);

      expect((container.firstElementChild as HTMLElement).className).toContain(
        "opacity-40",
      );
    });
  });
});

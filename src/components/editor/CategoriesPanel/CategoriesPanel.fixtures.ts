import type { CategoriesPanelItem } from "./CategoriesPanel.types";

// The three categories of the V8 frame "Desktop / Kategorie".
export const PANEL_CATEGORIES: CategoriesPanelItem[] = [
  {
    id: "transport",
    name: "Transport",
    questionCount: 2,
    axisCount: 1,
    isHidden: false,
    importance: 1,
  },
  {
    id: "finance",
    name: "Finanse",
    questionCount: 2,
    axisCount: 0,
    isHidden: false,
    importance: 2 / 3,
  },
  {
    id: "local",
    name: "Samorząd",
    questionCount: 2,
    axisCount: 0,
    isHidden: true,
    importance: 0.25,
  },
];

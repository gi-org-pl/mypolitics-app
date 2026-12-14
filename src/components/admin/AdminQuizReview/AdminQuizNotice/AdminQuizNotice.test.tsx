import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { AdminQuizNotice as Notice } from "@/types/admin";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizNotice } from "./AdminQuizNotice";

describe("<AdminQuizNotice />", () => {
  it.each<[Notice, string]>([
    ["approve", "Quiz opublikowany. Przyjmuje już odpowiedzi."],
    ["send-back", "Quiz wrócił do autora z uwagami."],
    ["reject", "Quiz odrzucony. Autor zobaczy powód."],
    ["remove", "Quiz usunięty z publikacji. Nie przyjmuje już odpowiedzi."],
    ["owner", "Autor ustawiony."],
    ["owner-cleared", "Quiz jest teraz bez autora."],
    [
      "conflict",
      "Status quizu zmienił się w międzyczasie. Pokazujemy aktualny.",
    ],
  ])("announces %s", (notice, text) => {
    renderWithI18n(<AdminQuizNotice notice={notice} />);

    expect(screen.getByRole("status").textContent).toBe(text);
  });
});

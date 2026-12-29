import { fireEvent, screen, within } from "@testing-library/react";
import { beforeAll, describe, expect, it } from "vitest";

import type { Survey } from "@/types/survey";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { loadDetailsDialog } from "./QuizOrientationDetails/utils/loadDetailsDialog";
import { QuizOrientations } from "./QuizOrientations";
import {
  createOrientations,
  createQuizOfGroups,
} from "./QuizOrientations.fixtures";

const getNames = (name: string, count: number) =>
  Array.from({ length: count }, (_, index) => `${name} ${index + 1}`);

const parties = (count: number) => ({
  title: "Kandydaci",
  orientations: createOrientations("party", getNames("Kandydat", count)),
});
const traits = (count: number) => ({
  title: "Cechy",
  orientations: createOrientations("ideology", getNames("Cecha", count)),
});

const renderSection = (survey: Survey) =>
  renderWithI18n(<QuizOrientations survey={survey} slug="quiz" colors={[]} />);

// The dialog is downloaded on demand; in a busy test run its first import
// can take longer than a query waits, so it is imported once up front.
beforeAll(async () => {
  await loadDetailsDialog();
});

describe("QuizOrientations", () => {
  it("is headed by the name of its group when there is one", () => {
    renderSection(createQuizOfGroups(parties(5)));

    expect(
      screen.getByRole("heading", { level: 2, name: "Kandydaci" }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(5);
    expect(screen.queryByRole("tablist")).not.toBeInTheDocument();
  });

  it("puts a few orientations of several groups in one list, the main result first", () => {
    renderSection(createQuizOfGroups(parties(2), traits(3)));

    expect(
      screen.getByRole("heading", { level: 2, name: "Możliwe wyniki" }),
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole("listitem").map(({ textContent }) => textContent),
    ).toEqual(["Kandydat 1", "Kandydat 2", "Cecha 1", "Cecha 2", "Cecha 3"]);
    expect(screen.queryByRole("tablist")).not.toBeInTheDocument();
  });

  it("has a tab for each group when there are more", () => {
    renderSection(createQuizOfGroups(parties(6), traits(7)));
    const tabs = screen.getByRole("tablist", { name: "Możliwe wyniki" });

    expect(
      within(tabs)
        .getAllByRole("tab")
        .map(({ textContent }) => textContent),
    ).toEqual(["Kandydaci", "Cechy"]);
    expect(
      within(screen.getByRole("tabpanel", { name: "Kandydaci" })).getAllByRole(
        "listitem",
      ),
    ).toHaveLength(6);

    fireEvent.click(within(tabs).getByRole("tab", { name: "Cechy" }));

    expect(
      within(screen.getByRole("tabpanel", { name: "Cechy" })).getAllByRole(
        "listitem",
      ),
    ).toHaveLength(7);
  });

  it("shows what an orientation is, and closing it brings the focus back", async () => {
    renderSection(createQuizOfGroups(parties(3)));
    const card = screen.getByRole("button", { name: "Kandydat 2" });
    card.focus();

    fireEvent.click(card);
    const dialog = await screen.findByRole("dialog", { name: /Kandydat 2/ });
    expect(dialog).toHaveTextContent(
      "Kandydat 2: opis tego, co oznacza ten wynik.",
    );
    fireEvent.click(
      within(dialog).getByRole("button", { name: "Zamknij okno" }),
    );

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(card).toHaveFocus();
  });

  it("has no section for a quiz that only tells right from wrong", () => {
    const { container } = renderSection(createQuizOfGroups(parties(2)));

    expect(container).toBeEmptyDOMElement();
  });
});

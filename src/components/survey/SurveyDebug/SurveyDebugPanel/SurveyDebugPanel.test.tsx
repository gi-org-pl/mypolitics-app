import { act, fireEvent, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { debugSurvey } from "@/utils/survey/debug/debugSurvey.fixtures";
import { getSurveySessionStore } from "@/utils/survey/session/getSurveySessionStore";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";

import { SurveyDebugPanel } from "./SurveyDebugPanel";

const store = getSurveySessionStore(debugSurvey);

const getLeader = () => screen.getByTestId("debug-leader");

// Picks a source of auto-fill from the select.
const chooseSource = (name: string) => {
  const select = screen.getByRole("button", { name: "Odpowiadaj jako" });

  select.focus();
  fireEvent.keyDown(select, { key: "Enter" });
  fireEvent.click(screen.getByRole("menuitemradio", { name }));
};

describe("<SurveyDebugPanel />", () => {
  beforeEach(() => {
    store.setState(createStartedSession(debugSurvey), true);
  });

  afterEach(() => sessionStorage.clear());

  it("shows the live result, auto-fill, the current question, the answers and the build", () => {
    renderWithI18n(<SurveyDebugPanel survey={debugSurvey} />);

    for (const name of [
      "Wynik na żywo",
      "Auto-uzupełnianie",
      "Bieżące pytanie",
      "Odpowiedzi jako JSON",
      "Build",
    ]) {
      expect(screen.getByRole("region", { name })).toBeInTheDocument();
    }

    expect(getLeader()).toHaveTextContent("Brak");
  });

  it("on a wide screen sticks below the header, ends before the footer and scrolls inside itself", () => {
    renderWithI18n(<SurveyDebugPanel survey={debugSurvey} />);

    expect(
      screen.getByRole("complementary", { name: "Panel debugowania" }),
    ).toHaveClass(
      "xl:sticky",
      "xl:top-24",
      "xl:max-h-[min(calc(100dvh-8rem),100%)]",
      "xl:overflow-y-auto",
    );
  });

  describe("when a question is answered in the questionnaire", () => {
    it("recomputes the result", () => {
      renderWithI18n(<SurveyDebugPanel survey={debugSurvey} />);

      act(() => {
        store.setState({
          ...store.getState(),
          entries: [{ questionId: "q1", answerId: "q1-a4" }],
        });
      });

      expect(getLeader()).toHaveTextContent("Prawica");
      expect(
        screen.getByRole("region", { name: "Bieżące pytanie" }),
      ).toHaveTextContent("Pytanie 2 z 3");
    });
  });

  describe("when the remaining questions are filled as an orientation", () => {
    it("answers them in the session and names the orientation the leader", () => {
      renderWithI18n(<SurveyDebugPanel survey={debugSurvey} />);

      chooseSource("Lewica");
      fireEvent.click(
        screen.getByRole("button", { name: "Wypełnij do końca" }),
      );

      expect(store.getState().entries).toHaveLength(3);
      expect(store.getState().phase).toBe("demographics");
      expect(getLeader()).toHaveTextContent("Lewica");
    });
  });

  describe("when the panel is folded", () => {
    it("hides its content and opens it again", () => {
      renderWithI18n(<SurveyDebugPanel survey={debugSurvey} />);

      const panel = screen.getByRole("complementary", {
        name: "Panel debugowania",
      });

      fireEvent.click(within(panel).getByRole("button", { name: "Zwiń" }));

      expect(
        screen.queryByRole("region", { name: "Wynik na żywo" }),
      ).not.toBeInTheDocument();

      fireEvent.click(within(panel).getByRole("button", { name: "Rozwiń" }));

      expect(
        screen.getByRole("region", { name: "Wynik na żywo" }),
      ).toBeInTheDocument();
    });
  });
});

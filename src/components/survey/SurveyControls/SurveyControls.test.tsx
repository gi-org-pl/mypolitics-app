import { fireEvent, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import arrowLeftIconUrl from "@/assets/icons/arrow-left.svg";
import cogIconUrl from "@/assets/icons/cog.svg";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { createNineQuestionSurvey } from "@/utils/vitest/survey/createNineQuestionSurvey";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { SurveyControls } from "./SurveyControls";
import type { SurveyControlsProps } from "./SurveyControls.types";

const DIVIDER = "survey-controls-pill-divider";
const FOCUS_CLASS_NAMES = [
  "focus-visible:outline-2",
  "focus-visible:outline-offset-2",
  "focus-visible:outline-solid",
  "focus-visible:outline-gi-primary",
];

const survey = createNineQuestionSurvey({ id: "controls-test" });

const renderControls = (props: Partial<SurveyControlsProps> = {}) =>
  renderWithI18n(
    <SurveyControls
      survey={survey}
      quizName="Quiz Name"
      onPrevious={vi.fn()}
      onReset={vi.fn()}
      {...props}
    />,
  );

const getBackButton = () =>
  screen.getByRole("button", { name: "Poprzednie pytanie" });

const getOptionsButton = () => screen.getByRole("button", { name: "Opcje" });

describe("<SurveyControls />", () => {
  describe("given a quiz with no options and nothing to start over from", () => {
    it("still has the settings button, with the whole row of controls", () => {
      const { container } = renderControls({
        survey: createSurvey({ id: "controls-test-short" }),
        isResetDisabled: true,
      });

      expect(getOptionsButton()).toBeVisible();
      expect(
        screen.queryByRole("button", { name: "Zacznij od nowa" }),
      ).not.toBeInTheDocument();
      expect(container.firstElementChild?.lastElementChild).toBe(
        getOptionsButton(),
      );
    });
  });

  describe("given only a quiz name", () => {
    it("shows the quiz name in the pill", () => {
      renderControls();

      expect(screen.getByText("Quiz Name")).toBeInTheDocument();
    });

    it("is a container, so that the pill follows the width of the row and not of the window", () => {
      const { container } = renderControls();

      expect(container.firstElementChild).toHaveClass("@container");
    });
  });

  describe("given a label", () => {
    it("shows the label alone", () => {
      renderControls({
        label: "Prawie koniec!",
        categoryName: "Światopogląd",
        questionsLeft: 11,
      });

      expect(screen.getByText("Prawie koniec!")).toBeInTheDocument();
      expect(screen.queryByText("Światopogląd")).not.toBeInTheDocument();
      expect(screen.queryByText("Quiz Name")).not.toBeInTheDocument();
      expect(screen.queryByText("11")).not.toBeInTheDocument();
    });
  });

  describe("given a category name and questions left", () => {
    it("shows the name, the divider and the number", () => {
      renderControls({ categoryName: "Światopogląd", questionsLeft: 11 });

      expect(screen.getByText("Światopogląd")).toBeInTheDocument();
      expect(screen.getByTestId(DIVIDER)).toBeInTheDocument();
      expect(screen.getByText("11")).toBeInTheDocument();
    });
  });

  describe("given a category name only", () => {
    it("shows the name without a divider", () => {
      renderControls({ categoryName: "Światopogląd" });

      expect(screen.getByText("Światopogląd")).toBeInTheDocument();
      expect(screen.queryByTestId(DIVIDER)).not.toBeInTheDocument();
    });
  });

  describe("given questions left only", () => {
    it("shows the number without a divider", () => {
      renderControls({ questionsLeft: 11 });

      expect(screen.getByText("11")).toBeInTheDocument();
      expect(screen.queryByTestId(DIVIDER)).not.toBeInTheDocument();
      expect(screen.queryByText("Quiz Name")).not.toBeInTheDocument();
    });
  });

  describe("given an empty quiz name and nothing else", () => {
    it("renders no pill and both buttons", () => {
      const { container } = renderControls({ quizName: "" });

      expect(getBackButton()).toBeInTheDocument();
      expect(getOptionsButton()).toBeInTheDocument();
      expect(container.firstElementChild?.children).toHaveLength(2);
    });

    it("keeps the buttons at the ends of the row", () => {
      const { container } = renderControls({ quizName: "" });

      expect(container.firstElementChild).toHaveClass(
        "w-full",
        "justify-between",
      );
    });
  });

  describe("when the back button is activated", () => {
    it("calls onPrevious", async () => {
      const user = userEvent.setup();
      const onPrevious = vi.fn();
      renderControls({ onPrevious });

      await user.click(getBackButton());

      expect(onPrevious).toHaveBeenCalledTimes(1);
    });

    it("calls onPrevious from the keyboard", async () => {
      const user = userEvent.setup();
      const onPrevious = vi.fn();
      renderControls({ onPrevious });

      await user.tab();
      await user.keyboard("{Enter}");

      expect(getBackButton()).toHaveFocus();
      expect(onPrevious).toHaveBeenCalledTimes(1);
    });
  });

  describe("given isPreviousDisabled", () => {
    it("disables the back button", () => {
      renderControls({ isPreviousDisabled: true });

      expect(getBackButton()).toBeDisabled();
      expect(getOptionsButton()).toBeEnabled();
    });

    it("does not call onPrevious", () => {
      const onPrevious = vi.fn();
      renderControls({ isPreviousDisabled: true, onPrevious });

      fireEvent.click(getBackButton());

      expect(onPrevious).not.toHaveBeenCalled();
    });

    it("draws the icon and the border in the disabled colour", () => {
      renderControls({ isPreviousDisabled: true });

      expect(getBackButton()).toHaveClass(
        "data-[disabled=true]:text-gi-dark-ash",
        "data-[disabled=true]:border-gi-dark-ash",
      );
      expect(getBackButton()).toHaveAttribute("data-disabled", "true");
    });
  });

  describe("given previousLabel", () => {
    it("names the back control with it", () => {
      renderControls({ previousLabel: "Wróć" });

      expect(screen.getByRole("button", { name: "Wróć" })).toBeInTheDocument();
      expect(
        screen.queryByRole("button", { name: "Poprzednie pytanie" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("given no previousLabel, or a blank one", () => {
    it.each([undefined, "", "   "])(
      'names the back control "Poprzednie pytanie" for %j',
      (previousLabel) => {
        renderControls({ previousLabel });

        expect(getBackButton()).toBeInTheDocument();
      },
    );
  });

  describe("accessibility", () => {
    it("names both buttons", () => {
      renderControls();

      expect(getBackButton()).toBeInTheDocument();
      expect(getOptionsButton()).toBeInTheDocument();
    });

    it("hides both icons from assistive technology", () => {
      renderControls();

      expect(getBackButton().firstElementChild).toHaveAttribute(
        "aria-hidden",
        "true",
      );
      expect(getOptionsButton().firstElementChild).toHaveAttribute(
        "aria-hidden",
        "true",
      );
    });

    it("keeps both icons visible when colours are forced", () => {
      renderControls();

      expect(getBackButton().firstElementChild).toHaveClass(
        "bg-current",
        "forced-colors:bg-[color:ButtonText]",
        "forced-colors:in-data-[disabled=true]:bg-[color:GrayText]",
      );
      expect(getOptionsButton().firstElementChild).toHaveClass(
        "bg-current",
        "forced-colors:bg-[color:ButtonText]",
        "forced-colors:in-data-[disabled=true]:bg-[color:GrayText]",
      );
    });

    it("draws each icon as a mask of its own file", () => {
      renderControls();

      const backIcon = getBackButton().firstElementChild as HTMLElement;
      const optionsIcon = getOptionsButton().firstElementChild as HTMLElement;

      expect(arrowLeftIconUrl).not.toBe(cogIconUrl);
      expect(backIcon.style.maskImage).toBe(`url("${arrowLeftIconUrl}")`);
      expect(optionsIcon.style.maskImage).toBe(`url("${cogIconUrl}")`);
    });

    it("shows keyboard focus on both buttons with an outline", () => {
      renderControls();

      expect(getBackButton()).toHaveClass(...FOCUS_CLASS_NAMES);
      expect(getOptionsButton()).toHaveClass(...FOCUS_CLASS_NAMES);
      expect(getBackButton()).not.toHaveClass("focus-visible:ring-[3px]");
    });

    it("announces the number with its meaning", () => {
      renderControls({ categoryName: "Światopogląd", questionsLeft: 11 });

      expect(
        screen.getByText("Pozostałe pytania w kategorii: 11"),
      ).toBeInTheDocument();
      expect(screen.getByText("11").parentElement).toHaveAttribute(
        "aria-hidden",
        "true",
      );
    });
  });

  describe("keys", () => {
    it("names the key of the back button only", () => {
      renderControls();

      expect(getBackButton()).toHaveAttribute("aria-keyshortcuts", "ArrowLeft");
      expect(getOptionsButton()).not.toHaveAttribute("aria-keyshortcuts");
    });

    describe("when the left arrow is pressed", () => {
      it("goes to the previous question", () => {
        const onPrevious = vi.fn();
        renderControls({ onPrevious });

        fireEvent.keyDown(window, { key: "ArrowLeft", code: "ArrowLeft" });

        expect(onPrevious).toHaveBeenCalledTimes(1);
      });

      it("does nothing while going back is disabled", () => {
        const onPrevious = vi.fn();
        renderControls({ onPrevious, isPreviousDisabled: true });

        fireEvent.keyDown(window, { key: "ArrowLeft", code: "ArrowLeft" });

        expect(onPrevious).not.toHaveBeenCalled();
      });
    });

    describe("while Ctrl is held", () => {
      it("shows the key of the back button only", () => {
        renderControls();

        fireEvent.keyDown(window, { key: "Control", code: "ControlLeft" });

        expect(
          within(getBackButton()).getByTestId("survey-answer-shortcut"),
        ).toBeInTheDocument();
        expect(
          within(getOptionsButton()).queryByTestId("survey-answer-shortcut"),
        ).not.toBeInTheDocument();
      });
    });
  });
});

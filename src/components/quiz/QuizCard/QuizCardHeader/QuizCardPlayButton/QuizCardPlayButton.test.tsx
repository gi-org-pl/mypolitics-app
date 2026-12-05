import { fireEvent, screen, within } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizCardPlayButton } from "./QuizCardPlayButton";
import { START_TEXT_CLASS_NAME } from "./QuizCardPlayButton.constants";
import type { QuizCardPlayButtonProps } from "./QuizCardPlayButton.types";

const BUTTON_NAME = "Rozpocznij quiz";
const START_TEXT = "Rozpocznij";

const renderPlayButton = (props: Partial<QuizCardPlayButtonProps> = {}) =>
  renderWithI18n(
    <QuizCardPlayButton
      isLight={false}
      isShowStartText={false}
      isLoading={false}
      onClick={vi.fn()}
      {...props}
    />,
  );

const getButton = () => screen.getByRole("button", { name: BUTTON_NAME });

const getIcon = () =>
  within(getButton()).getByRole("generic", { hidden: true });

describe("<QuizCardPlayButton />", () => {
  describe("given a card with a logo", () => {
    it("renders a button named after what it does", () => {
      renderPlayButton();

      expect(getButton()).toBeEnabled();
    });

    it("is named by its label only: the play icon is decorative", () => {
      renderPlayButton();

      const button = getButton();

      expect(within(button).queryByRole("img")).not.toBeInTheDocument();
      expect(getIcon()).toHaveAttribute("aria-hidden", "true");
      expect(button).toHaveTextContent("");
    });

    it("draws the play icon as a mask, in the shared way that survives forced colours", () => {
      renderPlayButton();

      const icon = getIcon();

      expect(icon.style.maskImage).toMatch(/^url\(".+"\)$/);
      expect(icon).toHaveClass(...BUTTON_ICON_MASK_CLASS_NAME.split(" "));
    });

    it("shows keyboard focus with the shared outline", () => {
      renderPlayButton();

      expect(getButton()).toHaveClass(...FOCUS_CLASS_NAME.split(" "));
    });

    it("does not submit a form around the card", () => {
      renderPlayButton();

      expect(getButton()).toHaveAttribute("type", "button");
    });
  });

  describe("given a card that shows its title as text", () => {
    it("renders the same button", () => {
      renderPlayButton({ isLight: true });

      expect(getButton()).toBeEnabled();
    });
  });

  describe("given isShowStartText", () => {
    it('renders the "Rozpocznij" label', () => {
      renderPlayButton({ isShowStartText: true });

      expect(within(getButton()).getByText(START_TEXT)).toBeInTheDocument();
    });

    it("keeps the same accessible name, which starts with the visible label", () => {
      renderPlayButton({ isShowStartText: true });

      expect(getButton()).toHaveAccessibleName(BUTTON_NAME);
      expect(BUTTON_NAME.startsWith(START_TEXT)).toBe(true);
    });

    it("shows the label from the wide breakpoint up and the icon alone below it, in CSS alone", () => {
      renderPlayButton({ isShowStartText: true });

      expect(within(getButton()).getByText(START_TEXT)).toHaveClass(
        ...START_TEXT_CLASS_NAME.split(" "),
      );
    });
  });

  describe("given no isShowStartText", () => {
    it("renders the icon alone", () => {
      renderPlayButton();

      expect(screen.queryByText(START_TEXT)).not.toBeInTheDocument();
    });
  });

  describe("given isLoading", () => {
    it("shows the loading state", () => {
      renderPlayButton({ isLoading: true });

      expect(getButton()).toHaveAttribute("aria-busy", "true");
    });

    it("cannot be activated", () => {
      const handleClick = vi.fn();
      renderPlayButton({ isLoading: true, onClick: handleClick });

      fireEvent.click(getButton());

      expect(getButton()).toBeDisabled();
      expect(handleClick).not.toHaveBeenCalled();
    });

    it("replaces the play icon with Athena's spinner", () => {
      renderPlayButton({ isLoading: true });

      expect(
        within(getButton()).queryByRole("generic", { hidden: true }),
      ).not.toBeInTheDocument();
    });

    it("keeps the label next to the spinner when the label is shown", () => {
      renderPlayButton({ isLoading: true, isShowStartText: true });

      expect(within(getButton()).getByText(START_TEXT)).toBeInTheDocument();
    });
  });

  describe("when activated", () => {
    it("calls onClick once", () => {
      const handleClick = vi.fn();
      renderPlayButton({ onClick: handleClick });

      fireEvent.click(getButton());

      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("does not let the click reach the card around it", () => {
      const handleCardClick = vi.fn();
      renderWithI18n(
        <article onClick={handleCardClick}>
          <QuizCardPlayButton
            isLight={false}
            isShowStartText={false}
            isLoading={false}
            onClick={vi.fn()}
          />
        </article>,
      );

      fireEvent.click(getButton());

      expect(handleCardClick).not.toHaveBeenCalled();
    });
  });

  describe("given the address of the quiz", () => {
    const PAGE_TEXT = "Strona quizu";

    const renderLink = (props: Partial<QuizCardPlayButtonProps> = {}) => {
      const Stub = createRoutesStub([
        {
          path: "/",
          Component: () => (
            <QuizCardPlayButton
              isLight={false}
              isShowStartText={false}
              isLoading={false}
              href="/quizzes/mypolitics"
              {...props}
            />
          ),
        },
        { path: "/quizzes/:quizSlug", Component: () => <p>{PAGE_TEXT}</p> },
      ]);

      renderWithI18n(<Stub initialEntries={["/"]} />);
    };

    const getLink = () => screen.getByRole("link", { name: BUTTON_NAME });

    it("is a link to the page of the quiz, not a button", () => {
      renderLink();

      expect(getLink()).toHaveAttribute("href", "/quizzes/mypolitics");
      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });

    it("keeps the look and the play icon of the button", () => {
      renderLink({ isShowStartText: true });

      expect(getLink()).toHaveClass("size-12", ...FOCUS_CLASS_NAME.split(" "));
      expect(within(getLink()).getByText(START_TEXT)).toBeInTheDocument();
      expect(
        getLink().querySelector<HTMLElement>('[aria-hidden="true"]')?.style
          .maskImage,
      ).toMatch(/^url\(".+"\)$/);
    });

    it("opens the page inside the app, and calls the handler without reaching the card", async () => {
      const handleClick = vi.fn();
      const handleCardClick = vi.fn();
      const Stub = createRoutesStub([
        {
          path: "/",
          Component: () => (
            <div onClick={handleCardClick}>
              <QuizCardPlayButton
                isLight={false}
                isShowStartText={false}
                isLoading={false}
                href="/quizzes/mypolitics"
                onClick={handleClick}
              />
            </div>
          ),
        },
        { path: "/quizzes/:quizSlug", Component: () => <p>{PAGE_TEXT}</p> },
      ]);
      renderWithI18n(<Stub initialEntries={["/"]} />);

      fireEvent.click(getLink());

      expect(await screen.findByText(PAGE_TEXT)).toBeInTheDocument();
      expect(handleClick).toHaveBeenCalledTimes(1);
      expect(handleCardClick).not.toHaveBeenCalled();
    });
  });
});

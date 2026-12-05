import { fireEvent, screen, within } from "@testing-library/react";
import { createRef } from "react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { PATHS } from "@/constants/paths";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { HeaderNav } from "./HeaderNav";

const renderNav = (
  props: Partial<React.ComponentProps<typeof HeaderNav>> = {},
  path: string = PATHS.home,
) => {
  const handleNavigate = vi.fn();

  renderWithI18n(
    <MemoryRouter initialEntries={[path]}>
      <HeaderNav variant="bar" onNavigate={handleNavigate} {...props} />
    </MemoryRouter>,
  );

  return { handleNavigate };
};

const getLinkNames = () =>
  within(screen.getByRole("navigation"))
    .getAllByRole("link")
    .map((link) => link.textContent);

describe("<HeaderNav />", () => {
  describe("given any variant", () => {
    it("renders a navigation landmark named as the main navigation", () => {
      renderNav();

      expect(
        screen.getByRole("navigation", { name: "Nawigacja główna" }),
      ).toBeInTheDocument();
    });

    it("links to the polls", () => {
      renderNav();

      expect(
        within(screen.getByRole("navigation")).getByRole("link", {
          name: "Sondaże",
        }),
      ).toHaveAttribute("href", PATHS.polls);
    });

    it("links to no section that has no page yet", () => {
      renderNav();

      expect(getLinkNames()).toEqual(["Sondaże"]);
      for (const href of [PATHS.debates, PATHS.quizzes]) {
        expect(
          screen
            .queryAllByRole("link")
            .filter((link) => link.getAttribute("href") === href),
        ).toEqual([]);
      }
    });
  });

  describe("given the polls link, which leads outside the app", () => {
    it("opens it in a new tab without access to the opener", () => {
      renderNav();

      const link = screen.getByRole("link", { name: "Sondaże" });

      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    });
  });

  describe("given the menu variant", () => {
    it("lists the same links", () => {
      renderNav({ variant: "menu" });

      expect(getLinkNames()).toEqual(["Sondaże"]);
    });
  });

  describe("given an id and a ref", () => {
    it("puts both on the navigation landmark", () => {
      const ref = createRef<HTMLElement>();
      renderNav({ variant: "menu", id: "menu-id", ref });

      const navigation = screen.getByRole("navigation");

      expect(navigation).toHaveAttribute("id", "menu-id");
      expect(ref.current).toBe(navigation);
    });
  });

  describe("given a page that none of the links leads to", () => {
    it("marks no link as current", () => {
      renderNav({}, PATHS.home);

      expect(
        screen.queryByRole("link", { current: "page" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("when a link is clicked", () => {
    it("reports the navigation", () => {
      const { handleNavigate } = renderNav();

      fireEvent.click(screen.getByRole("link", { name: "Sondaże" }));

      expect(handleNavigate).toHaveBeenCalledTimes(1);
    });
  });
});

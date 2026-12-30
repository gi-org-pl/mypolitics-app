import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { act, screen } from "@testing-library/react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { PATHS } from "@/constants/paths";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { FooterLeft } from "./FooterLeft";

describe("<FooterLeft />", () => {
  describe("given any year", () => {
    it("renders the myPolitics logo with its name", () => {
      renderWithI18n(<FooterLeft />);

      expect(screen.getByRole("img", { name: "myPolitics" })).toHaveAttribute(
        "src",
      );
    });

    it("renders both logos at the same height, the GI brand book minimum", () => {
      renderWithI18n(<FooterLeft />);

      expect(screen.getByRole("img", { name: "myPolitics" })).toHaveClass(
        "h-5",
      );
      expect(
        screen.getByRole("img", { name: "Generacja Innowacja" }),
      ).toHaveClass("h-5");
    });

    it("keeps its width beside the links of the footer", () => {
      const { container } = renderWithI18n(<FooterLeft />);

      expect(container.firstElementChild).toHaveClass("shrink-0");
    });

    it("renders the Generacja Innowacja logo as a link named after it", () => {
      renderWithI18n(<FooterLeft />);

      expect(
        screen.getByRole("link", { name: "Generacja Innowacja" }),
      ).toHaveAttribute("href", PATHS.generacjaInnowacja);
    });

    it("opens the Generacja Innowacja site in a new tab without access to the opener", () => {
      renderWithI18n(<FooterLeft />);

      const link = screen.getByRole("link", { name: "Generacja Innowacja" });

      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    });

    it("shows keyboard focus on the link as the shared outline", () => {
      renderWithI18n(<FooterLeft />);

      expect(
        screen.getByRole("link", { name: "Generacja Innowacja" }),
      ).toHaveClass(...FOCUS_CLASS_NAME.split(" "));
    });

    it("fades the logo that is a link under the pointer", () => {
      renderWithI18n(<FooterLeft />);

      expect(
        screen.getByRole("link", { name: "Generacja Innowacja" }),
      ).toHaveClass("hover:opacity-70", "motion-reduce:transition-none");
    });
  });

  describe("given the year 2031", () => {
    beforeEach(() => {
      vi.useFakeTimers();
      vi.setSystemTime(new Date("2031-06-15T12:00:00"));
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it("renders the copyright sign with that year", () => {
      renderWithI18n(<FooterLeft />);

      expect(screen.getByText("© 2031")).toBeInTheDocument();
    });
  });

  describe("given a page prerendered in an earlier year", () => {
    beforeEach(() => {
      vi.useFakeTimers({ toFake: ["Date"] });
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it("hydrates it without an error and shows the year of the browser", async () => {
      const page = (
        <I18nProvider i18n={i18n}>
          <FooterLeft />
        </I18nProvider>
      );
      const container = document.createElement("div");
      const onRecoverableError = vi.fn();

      vi.setSystemTime(new Date("2030-12-31T12:00:00"));
      container.innerHTML = renderToString(page);
      expect(container).toHaveTextContent("© 2030");

      vi.setSystemTime(new Date("2031-01-01T12:00:00"));
      const root = await act(async () =>
        hydrateRoot(container, page, { onRecoverableError }),
      );

      expect(container).toHaveTextContent("© 2031");
      expect(container).not.toHaveTextContent("2030");
      expect(onRecoverableError).not.toHaveBeenCalled();

      await act(async () => root.unmount());
    });
  });
});

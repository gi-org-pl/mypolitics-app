import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { renderToString } from "react-dom/server";
import { MemoryRouter, useLocation } from "react-router";
import { afterEach, describe, expect, it } from "vitest";

import { DEBUG_ON, DEBUG_STORAGE_KEY } from "@/constants/debug";

import { useDebugMode } from "./useDebugMode";

const renderAt = (entry: string) =>
  renderHook(() => ({ mode: useDebugMode(), location: useLocation() }), {
    wrapper: ({ children }: { children: ReactNode }) => (
      <MemoryRouter initialEntries={[entry]}>{children}</MemoryRouter>
    ),
  });

describe("useDebugMode()", () => {
  afterEach(() => sessionStorage.clear());

  describe("given the parameter in the address", () => {
    it("is on and the tab remembers it", () => {
      const { result } = renderAt("/quizzes/mypolitics?debug");

      expect(result.current.mode.isActive).toBe(true);
      expect(sessionStorage.getItem(DEBUG_STORAGE_KEY)).toBe(DEBUG_ON);
    });
  });

  describe("given a render before mount, as when a page is written to HTML", () => {
    it("is off, so that the first render in the browser matches the page", () => {
      const Probe = () => <p>{String(useDebugMode().isActive)}</p>;

      expect(
        renderToString(
          <MemoryRouter initialEntries={["/?debug"]}>
            <Probe />
          </MemoryRouter>,
        ),
      ).toBe("<p>false</p>");
    });
  });

  describe("given the off value in the address", () => {
    it("is off and the tab forgets it", () => {
      sessionStorage.setItem(DEBUG_STORAGE_KEY, DEBUG_ON);

      const { result } = renderAt("/?debug=0");

      expect(result.current.mode.isActive).toBe(false);
      expect(sessionStorage.getItem(DEBUG_STORAGE_KEY)).toBeNull();
    });
  });

  describe("given no parameter", () => {
    it("is on when the tab remembers the mode", () => {
      sessionStorage.setItem(DEBUG_STORAGE_KEY, DEBUG_ON);

      expect(renderAt("/").result.current.mode.isActive).toBe(true);
    });

    it("is off otherwise, and writes nothing", () => {
      expect(renderAt("/").result.current.mode.isActive).toBe(false);
      expect(sessionStorage.getItem(DEBUG_STORAGE_KEY)).toBeNull();
    });
  });

  describe("when it is turned off", () => {
    it("puts the off value into the address, keeps the rest of it, and the tab forgets the mode", () => {
      sessionStorage.setItem(DEBUG_STORAGE_KEY, DEBUG_ON);

      const { result } = renderAt("/quizzes/mypolitics?lang=pl#top");

      act(() => result.current.mode.turnOff());

      expect(result.current.mode.isActive).toBe(false);
      expect(result.current.location.pathname).toBe("/quizzes/mypolitics");
      expect(result.current.location.search).toBe("?lang=pl&debug=0");
      expect(result.current.location.hash).toBe("#top");
      expect(sessionStorage.getItem(DEBUG_STORAGE_KEY)).toBeNull();
    });
  });
});

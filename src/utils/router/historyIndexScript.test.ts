import { UNSAFE_createBrowserHistory } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { HISTORY_INDEX_SCRIPT } from "./historyIndexScript";

const runScript = () => {
  const script = document.createElement("script");

  script.textContent = HISTORY_INDEX_SCRIPT;
  document.body.append(script);
  script.remove();
};

describe("HISTORY_INDEX_SCRIPT", () => {
  beforeEach(() => {
    window.history.replaceState(null, "");
  });

  afterEach(() => {
    vi.restoreAllMocks();
    window.history.replaceState(null, "");
  });

  describe("given a page opened for the first time", () => {
    it("leaves the router nothing to write when it starts", () => {
      runScript();
      const replaceState = vi.spyOn(window.history, "replaceState");

      UNSAFE_createBrowserHistory();

      expect(replaceState).not.toHaveBeenCalled();
    });

    it("keeps the key the scroll restoration gave the entry", () => {
      window.history.replaceState({ key: "abc" }, "");

      runScript();

      expect(window.history.state).toEqual({ key: "abc", idx: 0 });
    });
  });

  describe("given a page loaded again further on in the history", () => {
    it("keeps its number", () => {
      window.history.replaceState({ key: "abc", idx: 3 }, "");

      runScript();

      expect(window.history.state).toEqual({ key: "abc", idx: 3 });
    });
  });
});

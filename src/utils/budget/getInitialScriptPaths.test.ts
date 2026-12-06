import { describe, expect, it } from "vitest";

import { getInitialScriptPaths } from "./getInitialScriptPaths";

const HTML = `<!DOCTYPE html><html><head>
<link rel="modulepreload" href="/assets/manifest-1.js"/>
<link rel="modulepreload" href="/assets/entry.client-2.js"/>
<link rel="modulepreload" href="/assets/root-3.js"/>
<link rel="stylesheet" href="/assets/root-4.css"/>
</head><body>
<script type="module" async="">import "/assets/manifest-1.js";
import * as route0 from "/assets/root-3.js";
import("/assets/entry.client-2.js");</script>
<img src="/assets/banner-5.webp"/>
</body></html>`;

describe("getInitialScriptPaths()", () => {
  describe("given the HTML of a built page", () => {
    it("lists each JavaScript module it loads once, in order", () => {
      expect(getInitialScriptPaths(HTML)).toEqual([
        "/assets/manifest-1.js",
        "/assets/entry.client-2.js",
        "/assets/root-3.js",
      ]);
    });

    it("leaves out stylesheets and images", () => {
      expect(
        getInitialScriptPaths(HTML).some((path) => !path.endsWith(".js")),
      ).toBe(false);
    });
  });

  describe("given HTML with no script", () => {
    it("lists nothing", () => {
      expect(getInitialScriptPaths("<html></html>")).toEqual([]);
    });
  });
});

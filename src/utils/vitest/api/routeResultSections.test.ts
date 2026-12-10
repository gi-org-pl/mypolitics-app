import { AxiosHeaders, type InternalAxiosRequestConfig } from "axios";
import { describe, expect, it, vi } from "vitest";

import { createApiReply } from "./createApiReply";
import { routeResultSections } from "./routeResultSections";

const createConfig = (url?: string): InternalAxiosRequestConfig => ({
  headers: new AxiosHeaders(),
  url,
});

describe("routeResultSections()", () => {
  describe("given a request for the result sections of a survey", () => {
    it("hands it to the adapter of the sections", async () => {
      const main = vi.fn(createApiReply(200, { id: "survey" }));
      const sections = vi.fn(createApiReply(200, []));

      await expect(
        routeResultSections(
          main,
          sections,
        )(createConfig("/v1/survey/abc/result-sections")),
      ).resolves.toMatchObject({ data: [] });
      expect(main).not.toHaveBeenCalled();
    });
  });

  describe("given any other request", () => {
    it.each([["/v1/survey/abc"], ["/v1/project/abc"], [undefined]])(
      "hands %j to the main adapter",
      async (url) => {
        const main = vi.fn(createApiReply(200, { id: "survey" }));
        const sections = vi.fn(createApiReply(200, []));

        await expect(
          routeResultSections(main, sections)(createConfig(url)),
        ).resolves.toMatchObject({ data: { id: "survey" } });
        expect(sections).not.toHaveBeenCalled();
      },
    );
  });
});

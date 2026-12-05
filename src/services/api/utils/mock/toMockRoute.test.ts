import { describe, expect, it } from "vitest";

import { toMockRoute } from "./toMockRoute";

const ID = "606d83eb-9e9c-4380-8006-447f27000000";

describe("toMockRoute", () => {
  describe("given a read the mock may answer", () => {
    it("names it and the identifier in its path", () => {
      expect(toMockRoute({ method: "get", url: `/v1/project/${ID}` })).toEqual({
        kind: "project",
        id: ID,
      });
      expect(toMockRoute({ method: "get", url: `/v1/survey/${ID}` })).toEqual({
        kind: "survey",
        id: ID,
      });
      expect(
        toMockRoute({ method: "get", url: `/v1/survey/${ID}/result-sections` }),
      ).toEqual({ kind: "sections", id: ID });
      expect(toMockRoute({ method: "get", url: `/v1/result/${ID}` })).toEqual({
        kind: "result",
        id: ID,
      });
    });

    it("reads the identifier decoded and in lower case, without the query", () => {
      expect(
        toMockRoute({
          method: "GET",
          url: `/v1/survey/${encodeURIComponent(ID.toUpperCase())}?lang=pl`,
        }),
      ).toEqual({ kind: "survey", id: ID });
    });

    it("takes a request with no method as a read", () => {
      expect(toMockRoute({ url: `/v1/survey/${ID}` })).toEqual({
        kind: "survey",
        id: ID,
      });
    });
  });

  describe("given the creation of a result", () => {
    it("names it", () => {
      expect(toMockRoute({ method: "post", url: "/v1/result" })).toEqual({
        kind: "create-result",
      });
    });
  });

  describe("given any other request", () => {
    it("is nothing", () => {
      expect(toMockRoute({ method: "post", url: `/v1/survey/${ID}` })).toBe(
        undefined,
      );
      expect(toMockRoute({ method: "delete", url: `/v1/result/${ID}` })).toBe(
        undefined,
      );
      expect(toMockRoute({ method: "get", url: "/v1/project" })).toBe(
        undefined,
      );
      expect(toMockRoute({ method: "get", url: `/v1/answers/${ID}` })).toBe(
        undefined,
      );
      expect(toMockRoute({ method: "get" })).toBe(undefined);
    });

    it("is nothing for a path whose identifier cannot be decoded", () => {
      expect(toMockRoute({ method: "get", url: "/v1/survey/%E0%A4%A" })).toBe(
        undefined,
      );
    });
  });
});

import { describe, expect, it } from "vitest";

import type { ApiOrientationRequest } from "@/types/survey-publish";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { writeOrientations } from "./writeOrientations";

const orientation = (
  id: string,
  linkedOrientations: string[] = [],
  color = "#112233",
): ApiOrientationRequest => ({
  id,
  type: "IDEOLOGY",
  generalName: { pl: `Orientacja ${id}` },
  description: { pl: "" },
  color,
  isHidden: false,
  isOfficial: false,
  linkedOrientations,
});

const setup = () => {
  const requests: { route: string; body: unknown }[] = [];
  const http = createAccountHttp(async (config) => {
    requests.push({
      route: `${config.method?.toUpperCase()} ${config.url}`,
      body: config.data ? JSON.parse(config.data as string) : undefined,
    });

    return createApiReply(200, {})(config);
  });
  let counter = 0;
  const createId = () => `new-${(counter += 1)}`;

  return { http, requests, createId };
};

const BASE = "/v1/survey/s1/orientations";

describe("writeOrientations()", () => {
  describe("given orientations that did not change", () => {
    it("writes nothing and keeps the ids", async () => {
      const { http, requests, createId } = setup();

      const ids = await writeOrientations(http, {
        surveyId: "s1",
        sent: [orientation("o1")],
        next: [orientation("o1")],
        ids: { o1: "api-o1" },
        createId,
      });

      expect(requests).toEqual([]);
      expect(ids).toEqual({ o1: "api-o1" });
    });
  });

  describe("given a changed orientation", () => {
    it("changes it in place, with the API ids of its links and no id in the body", async () => {
      const { http, requests, createId } = setup();

      const ids = await writeOrientations(http, {
        surveyId: "s1",
        sent: [orientation("o1"), orientation("o2")],
        next: [orientation("o1", ["o2"], "#000000"), orientation("o2")],
        ids: { o1: "api-o1", o2: "api-o2" },
        createId,
      });

      expect(requests).toEqual([
        {
          route: `PUT ${BASE}/api-o1`,
          body: {
            type: "IDEOLOGY",
            generalName: { pl: "Orientacja o1" },
            description: { pl: "" },
            color: "#000000",
            isHidden: false,
            isOfficial: false,
            linkedOrientations: ["api-o2"],
          },
        },
      ]);
      expect(ids).toEqual({ o1: "api-o1", o2: "api-o2" });
    });
  });

  describe("given a new orientation linked to one the copy has", () => {
    it("adds it with its links and an id of its own", async () => {
      const { http, requests, createId } = setup();

      const ids = await writeOrientations(http, {
        surveyId: "s1",
        sent: [orientation("o1")],
        next: [orientation("o1"), orientation("o2", ["o1"])],
        ids: { o1: "api-o1" },
        createId,
      });

      expect(requests).toEqual([
        {
          route: `POST ${BASE}`,
          body: expect.objectContaining({
            id: "new-1",
            linkedOrientations: ["api-o1"],
          }),
        },
      ]);
      expect(ids).toEqual({ o1: "api-o1", o2: "new-1" });
    });
  });

  describe("given new orientations linked to each other", () => {
    it("adds them, then links the one that was added before the other", async () => {
      const { http, requests, createId } = setup();

      const ids = await writeOrientations(http, {
        surveyId: "s1",
        sent: [],
        next: [orientation("o1", ["o2"]), orientation("o2", ["o1"])],
        ids: {},
        createId,
      });

      expect(requests.map(({ route }) => route)).toEqual([
        `POST ${BASE}`,
        `POST ${BASE}`,
        `PUT ${BASE}/new-1`,
      ]);
      expect(requests[0].body).toMatchObject({
        id: "new-1",
        linkedOrientations: [],
      });
      expect(requests[1].body).toMatchObject({
        id: "new-2",
        linkedOrientations: ["new-1"],
      });
      expect(requests[2].body).toMatchObject({ linkedOrientations: ["new-2"] });
      expect(ids).toEqual({ o1: "new-1", o2: "new-2" });
    });
  });

  describe("given an orientation the draft no longer has", () => {
    it("leaves it for later", async () => {
      const { http, requests, createId } = setup();

      const ids = await writeOrientations(http, {
        surveyId: "s1",
        sent: [orientation("o1")],
        next: [],
        ids: { o1: "api-o1" },
        createId,
      });

      expect(requests).toEqual([]);
      expect(ids).toEqual({ o1: "api-o1" });
    });
  });
});

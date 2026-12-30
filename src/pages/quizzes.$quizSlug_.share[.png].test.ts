// @vitest-environment node
import type { LoaderFunctionArgs } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { listedQuizPageLoader } from "@/services/api/listedQuizPageLoader";

import { loader } from "./quizzes.$quizSlug_.share[.png]";

vi.mock("@/services/api/listedQuizPageLoader");

const LISTED = {
  slug: "wyborczy-2023",
  name: "Quiz wyborczy",
  description: "Quiz o wyborach.",
};

const load = (quizSlug: string) =>
  loader({ params: { quizSlug } } as unknown as LoaderFunctionArgs);

describe("the share image route", () => {
  beforeEach(() => {
    vi.mocked(listedQuizPageLoader).mockImplementation(async (slug) =>
      slug === LISTED.slug ? LISTED : null,
    );
  });

  describe("given the slug of a quiz of the API's list", () => {
    it("answers with a PNG", async () => {
      const response = await load(LISTED.slug);
      const png = new Uint8Array(await response.arrayBuffer());

      expect(response.status).toBe(200);
      expect(response.headers.get("Content-Type")).toBe("image/png");
      expect([...png.slice(1, 4)]).toEqual([0x50, 0x4e, 0x47]);
    });
  });

  describe("given a slug the list does not have, or in another letter case", () => {
    it.each(["qt-2025", "WYBORCZY-2023"])(
      "answers 404 for %j",
      async (slug) => {
        await expect(load(slug)).rejects.toMatchObject({ status: 404 });
      },
    );
  });
});

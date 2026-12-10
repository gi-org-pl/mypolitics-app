// @vitest-environment node
import type { LoaderFunctionArgs } from "react-router";
import { describe, expect, it } from "vitest";

import { loader } from "./quizzes.$quizSlug_.share[.png]";

const load = (quizSlug: string) =>
  loader({ params: { quizSlug } } as unknown as LoaderFunctionArgs);

describe("the share image route", () => {
  describe("given the slug of a quiz the app has a page for", () => {
    it("answers with a PNG", async () => {
      const response = await load("mypolitics");
      const png = new Uint8Array(await response.arrayBuffer());

      expect(response.status).toBe(200);
      expect(response.headers.get("Content-Type")).toBe("image/png");
      expect([...png.slice(1, 4)]).toEqual([0x50, 0x4e, 0x47]);
    });
  });

  describe("given a slug the app does not know, or in another letter case", () => {
    it.each(["wyborczy-2023", "MyPolitics"])(
      "answers 404 for %j",
      async (slug) => {
        await expect(load(slug)).rejects.toMatchObject({ status: 404 });
      },
    );
  });
});

import { mkdtemp, readdir, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { writeCrawlerFiles } from "./writeCrawlerFiles";

const SITE_URL = "https://mypolitics.pl";

let directory: string;

const read = (file: string) => readFile(path.join(directory, file), "utf8");

beforeEach(async () => {
  directory = await mkdtemp(path.join(tmpdir(), "crawler-files-"));
});

afterEach(async () => {
  await rm(directory, { recursive: true, force: true });
});

describe("writeCrawlerFiles()", () => {
  describe("given a build that search engines may index", () => {
    beforeEach(async () => {
      await writeCrawlerFiles({
        directory,
        siteUrl: SITE_URL,
        noIndex: false,
        paths: ["/", "/terms"],
      });
    });

    it("writes a robots.txt that allows crawling and names the sitemap", async () => {
      expect(await read("robots.txt")).toBe(
        "User-agent: *\nAllow: /\n\nSitemap: https://mypolitics.pl/sitemap.xml\n",
      );
    });

    it("writes a sitemap of exactly the given pages, as absolute addresses", async () => {
      const sitemap = await read("sitemap.xml");

      expect(sitemap).toContain("<loc>https://mypolitics.pl/</loc>");
      expect(sitemap).toContain("<loc>https://mypolitics.pl/terms</loc>");
      expect(sitemap.match(/<loc>/g)).toHaveLength(2);
    });
  });

  describe("given a build kept out of search engines", () => {
    beforeEach(async () => {
      await writeCrawlerFiles({
        directory,
        siteUrl: "https://dev.mypolitics.pl",
        noIndex: true,
        paths: ["/", "/terms"],
      });
    });

    it("writes a robots.txt that disallows everything", async () => {
      expect(await read("robots.txt")).toBe("User-agent: *\nDisallow: /\n");
    });

    it("writes no sitemap", async () => {
      expect(await readdir(directory)).toEqual(["robots.txt"]);
    });
  });
});

import { rm, writeFile } from "node:fs/promises";
import path from "node:path";

// Relative imports: React Router loads this file for its config, where the
// `@` alias is not resolved.
import { LLMS_PATHS, ROBOTS_FILE, SITEMAP_FILE } from "../../constants/seo";
import type { CrawlerFilesInput } from "../../types/seo";
import { toRobotsTxt } from "./toRobotsTxt";
import { toSitemapXml } from "./toSitemapXml";

// Writes robots.txt, and the sitemap of the indexable pages, into the root of
// the built site. Run once the build is done. A build kept out of search
// engines gets a robots.txt that disallows everything, no sitemap and no
// files for language models.
export const writeCrawlerFiles = async ({
  directory,
  siteUrl,
  noIndex,
  paths,
}: CrawlerFilesInput): Promise<void> => {
  const sitemapUrl = `${siteUrl}/${SITEMAP_FILE}`;

  await writeFile(
    path.join(directory, ROBOTS_FILE),
    toRobotsTxt(noIndex, sitemapUrl),
  );

  if (noIndex) {
    // The files for language models are plain text: they cannot carry a
    // noindex, so a build kept out of search engines does not publish them.
    await Promise.all(
      LLMS_PATHS.map((file) => rm(path.join(directory, file), { force: true })),
    );

    return;
  }

  await writeFile(
    path.join(directory, SITEMAP_FILE),
    toSitemapXml(paths.map((pagePath) => `${siteUrl}${pagePath}`)),
  );
};

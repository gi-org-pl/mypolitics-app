// What the files for crawlers are written from (`writeCrawlerFiles`).
export interface CrawlerFilesInput {
  // The folder of the built site, where the files go.
  directory: string;
  // The address of the site, without a trailing slash.
  siteUrl: string;
  // Whether the build is kept out of search engines.
  noIndex: boolean;
  // The addresses inside the site that the sitemap lists.
  paths: readonly string[];
}

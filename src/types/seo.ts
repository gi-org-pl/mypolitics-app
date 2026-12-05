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

// A request to the preview server of the build, as far as finding its page
// goes (`toPreviewUrl`).
export interface PreviewRequest {
  method: string;
  // The address asked for, inside the site, with its query.
  url: string;
  // The Accept header, if the request has one.
  accept?: string;
}

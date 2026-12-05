// The JavaScript a built page loads before it can run (`measureInitialScripts`).
export interface PageScriptSize {
  // The HTML file of the page, inside the built site.
  htmlFile: string;
  // How many JavaScript files it names.
  files: number;
  // Their size together, compressed with gzip.
  gzipBytes: number;
}

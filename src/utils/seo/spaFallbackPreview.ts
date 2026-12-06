import { existsSync } from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";

// Relative import: this file is loaded with the Vite config, where the `@`
// alias is not resolved yet.
import { toPreviewUrl } from "./toPreviewUrl";

// Makes `vite preview` answer like the static host of the built site: a
// prerendered page from its own HTML, and every other page from the empty
// shell of the app. Without it, Vite answers every unknown address with
// `index.html`, which is the prerendered home page, and a result would start
// from the HTML of home. Only the preview server is changed; the dev server
// and the build are not.
export const spaFallbackPreview = (): Plugin => ({
  name: "mypolitics:spa-fallback-preview",
  configurePreviewServer(server) {
    const root = path.resolve(server.config.root, server.config.build.outDir);

    server.middlewares.use((request, _response, next) => {
      const url = toPreviewUrl(
        {
          method: request.method ?? "GET",
          url: request.url ?? "/",
          accept: request.headers.accept,
        },
        (file) => existsSync(path.join(root, file)),
      );

      if (url !== undefined) request.url = url;
      next();
    });
  },
});

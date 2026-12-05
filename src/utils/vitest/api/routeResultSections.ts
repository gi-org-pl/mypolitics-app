import type { AxiosAdapter } from "axios";

// An adapter for a test that sends the requests for result sections to an
// adapter of their own and every other request to the main one: a quiz is
// read together with its sections, and a test of the quiz keeps counting and
// answering its own requests in order.
export const routeResultSections =
  (main: AxiosAdapter, sections: AxiosAdapter): AxiosAdapter =>
  (config) =>
    (config.url?.endsWith("/result-sections") ? sections : main)(config);

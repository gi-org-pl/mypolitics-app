import type { AxiosAdapter } from "axios";

import { createApiReply } from "./createApiReply";

// An adapter for a test that answers each request with the adapter of its
// method and path, such as "POST /v1/session", and every other request with
// 404 - as the API answers an address it does not have.
export const routeRequests =
  (routes: Record<string, AxiosAdapter>): AxiosAdapter =>
  (config) => {
    const route = `${config.method?.toUpperCase()} ${config.url}`;

    return (routes[route] ?? createApiReply(404))(config);
  };

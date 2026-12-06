import type { AccountClient } from "@/types/auth";

import { createLazyAuthClient } from "./createLazyAuthClient";

// The client the app signs in with: the accounts of the API, at the address
// the build names (VITE_API_URL) or the default one. Its code is downloaded
// on the first request, not with the first page (the budget of #295).
export const authClient: AccountClient = createLazyAuthClient(() =>
  import("./createApiAuthClient").then(({ createApiAuthClient }) =>
    createApiAuthClient(),
  ),
);

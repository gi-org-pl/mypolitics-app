import type { AccountClient } from "@/types/auth";

import { createApiAuthClient } from "./createApiAuthClient";

// The client the app signs in with: the accounts of the API, at the address
// the build names (VITE_API_URL) or the default one.
export const authClient: AccountClient = createApiAuthClient();

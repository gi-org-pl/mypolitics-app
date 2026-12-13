import axios, { type AxiosInstance } from "axios";

import {
  LIBRARY_MANIFEST_PATH,
  LIBRARY_ORIGIN,
  LIBRARY_TIMEOUT_MS,
} from "@/constants/asset-library";

let client: AxiosInstance | undefined;

// The HTTP client of the library's manifests: public files, read without
// cookies, made on the first request.
export const getLibraryHttpClient = (): AxiosInstance => {
  client ??= axios.create({
    baseURL: `${LIBRARY_ORIGIN}${LIBRARY_MANIFEST_PATH}`,
    timeout: LIBRARY_TIMEOUT_MS,
  });

  return client;
};

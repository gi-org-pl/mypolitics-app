import { NODE_IMAGE_READ_TIMEOUT_MS } from "@/constants/node-image";
import { withTimeout } from "@/utils/async/withTimeout";
import { readBlobDataUri } from "@/utils/file/readBlobDataUri";

const readFile = async (url: string): Promise<string | undefined> => {
  const response = await fetch(url);

  return response.ok ? readBlobDataUri(await response.blob()) : undefined;
};

// What is at an address, as a data URI, so that a picture can carry it. A
// data URI is returned as it is. Undefined when it cannot be read, or not in
// time: a picture without one image is better than no picture.
export const readUrlAsDataUri = async (
  url: string,
): Promise<string | undefined> => {
  if (url.startsWith("data:")) return url;

  try {
    return await withTimeout(
      readFile(url),
      NODE_IMAGE_READ_TIMEOUT_MS,
      undefined,
    );
  } catch {
    return undefined;
  }
};

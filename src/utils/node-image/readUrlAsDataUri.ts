import { readBlobDataUri } from "@/utils/file/readBlobDataUri";

// What is at an address, as a data URI, so that a picture can carry it. A
// data URI is returned as it is. Undefined when it cannot be read: a picture
// without one image is better than no picture.
export const readUrlAsDataUri = async (
  url: string,
): Promise<string | undefined> => {
  if (url.startsWith("data:")) return url;

  try {
    const response = await fetch(url);

    return response.ok
      ? await readBlobDataUri(await response.blob())
      : undefined;
  } catch {
    return undefined;
  }
};

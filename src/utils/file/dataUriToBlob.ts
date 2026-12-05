const DATA_URI_PATTERN = /^data:([^;,]*)(;base64)?,(.*)$/s;

// A data URI as a blob, or nothing when the text is not a data URI.
export const dataUriToBlob = (uri: string): Blob | undefined => {
  const match = DATA_URI_PATTERN.exec(uri);

  if (!match) {
    return undefined;
  }

  const [, type, base64, data] = match;

  try {
    const bytes = base64
      ? Uint8Array.from(atob(data), (character) => character.charCodeAt(0))
      : new TextEncoder().encode(decodeURIComponent(data));

    return new Blob([bytes], { type });
  } catch {
    return undefined;
  }
};

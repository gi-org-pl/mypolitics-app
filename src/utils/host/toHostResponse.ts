import { SECURITY_HEADERS } from "@/constants/host";

// An answer of the host as it leaves it: the same body with the headers of the
// site, another status when one is given, and a header that keeps the page out
// of search engines when it is not for them.
export const toHostResponse = (
  response: Response,
  {
    status = response.status,
    noIndex = false,
  }: { status?: number; noIndex?: boolean } = {},
): Response => {
  const headers = new Headers(response.headers);

  for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
    headers.set(name, value);
  }
  if (noIndex) headers.set("X-Robots-Tag", "noindex");

  return new Response(response.body, { status, headers });
};

import type { Page, Request, Route } from "@playwright/test";

// The account endpoints of the API, answered in the browser. The session is
// a flag of this mock, as the API's cookie would be: Google signs the person
// in and sends them back to the site's home, as the API does, MOCK_PASSWORD
// with the account's address signs in on the spot, and signing out ends it -
// here or on every device. A change of the name or the language is kept, and
// the account says which of the two ways started the session. Fictional
// account.
export const MOCK_ACCOUNT = {
  id: "0b6f3c4e-2d1a-4c55-9a3e-6f1d2b7c8e90",
  email: "ala.nowak@example.com",
  name: "Ala Nowak",
  language: "pl",
  status: "ACTIVE",
  termsVersion: "2026-10-01",
  termsAcceptedAt: "2026-10-01",
  emailVerifiedAt: "2026-10-01",
  termsUpToDate: true,
  mfaEnabled: false,
  signedInWith: "google",
  createdAt: "2026-10-01",
  roles: ["CREATOR"],
};

export const MOCK_PASSWORD = "dobre-haslo-123";

export interface AuthApiMock {
  isSignedIn: () => boolean;
  googleStarts: string[]; // the addresses a Google sign-in was started at
  registrations: unknown[]; // the bodies of the registrations sent
  resetRequests: string[]; // the addresses a new password was asked for
  changes: unknown[]; // the bodies of PATCH /v1/account/me
}

// The token of an e-mail link that works; any other is expired.
export const MOCK_LINK_TOKEN = "valid-token";

// A credentialed request is answered only with its own origin named, never
// with "*".
const corsHeaders = (request: Request): Record<string, string> => ({
  "access-control-allow-origin": request.headers().origin ?? "*",
  "access-control-allow-credentials": "true",
  "access-control-allow-methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
  "access-control-allow-headers": "Content-Type, Authorization",
});

const answer = (route: Route, status: number, body?: unknown) =>
  route.fulfill({
    status,
    headers: corsHeaders(route.request()),
    contentType: "application/json",
    body: body === undefined ? undefined : JSON.stringify(body),
  });

export const mockAuthApi = async (
  page: Page,
  {
    signedIn = false,
    termsUpToDate = true,
  }: { signedIn?: boolean; termsUpToDate?: boolean } = {},
): Promise<AuthApiMock> => {
  let session = signedIn;
  let account = { ...MOCK_ACCOUNT, termsUpToDate };
  const googleStarts: string[] = [];
  const registrations: unknown[] = [];
  const resetRequests: string[] = [];
  const changes: unknown[] = [];
  const unauthorized = (route: Route) =>
    answer(route, 401, { statusCode: 401, message: "Unauthorized" });

  await page.route("**/v1/account/me", (route) => {
    const method = route.request().method();

    if (method === "OPTIONS") return answer(route, 204);
    if (!session) return unauthorized(route);
    if (method === "PATCH") {
      const change = route.request().postDataJSON() as Partial<
        typeof MOCK_ACCOUNT
      >;
      changes.push(change);
      account = { ...account, ...change };
    }

    return answer(route, 200, account);
  });

  await page.route("**/v1/account/me/sessions", (route) => {
    if (route.request().method() === "OPTIONS") return answer(route, 204);
    if (!session) return unauthorized(route);

    session = false;

    return answer(route, 204);
  });

  // Accepting the current terms makes them the account's.
  await page.route("**/v1/account/me/terms", (route) => {
    const method = route.request().method();

    if (method === "OPTIONS") return answer(route, 204);
    if (method !== "PUT" || !session) return answer(route, 401);
    account = { ...account, termsUpToDate: true };

    return answer(route, 200, account);
  });

  await page.route("**/v1/session", (route) => {
    const method = route.request().method();

    if (method === "OPTIONS") return answer(route, 204);
    if (method === "POST") {
      const { email, password } = route.request().postDataJSON() as {
        email?: string;
        password?: string;
      };
      if (email !== MOCK_ACCOUNT.email || password !== MOCK_PASSWORD) {
        return answer(route, 401, {
          statusCode: 401,
          error: "Unauthorized",
          message: "Invalid e-mail or password.",
        });
      }
      session = true;
      account = { ...account, signedInWith: "password" };

      return answer(route, 204);
    }
    if (method !== "DELETE") return answer(route, 404);

    session = false;

    return answer(route, 204);
  });

  // A registration is accepted whatever the address, as the API does.
  await page.route("**/v1/account", (route) => {
    const method = route.request().method();

    if (method === "OPTIONS") return answer(route, 204);
    if (method !== "POST") return answer(route, 404);
    registrations.push(route.request().postDataJSON());

    return answer(route, 202);
  });

  // The e-mail links: a request for a link is accepted for any address, and
  // a token works when it is MOCK_LINK_TOKEN.
  const linkRoute =
    (accept: (body: Record<string, unknown>) => number) => (route: Route) => {
      const method = route.request().method();

      if (method === "OPTIONS") return answer(route, 204);
      if (method !== "POST") return answer(route, 404);

      const status = accept(route.request().postDataJSON() ?? {});

      return status === 400
        ? answer(route, 400, {
            statusCode: 400,
            error: "Bad Request",
            message: "Token is invalid or has expired.",
          })
        : answer(route, status);
    };
  const byToken = (body: Record<string, unknown>) =>
    body.token === MOCK_LINK_TOKEN ? 204 : 400;

  await page.route("**/v1/account/verification", linkRoute(byToken));
  await page.route(
    "**/v1/account/verification/resend",
    linkRoute(() => 202),
  );
  await page.route(
    "**/v1/password-reset",
    linkRoute((body) => {
      resetRequests.push(String(body.email));
      return 202;
    }),
  );
  await page.route("**/v1/password-reset/confirm", linkRoute(byToken));

  // The API's page that leads to Google and back: here it signs in at once
  // and sends the browser to the site's home, as the API's callback does.
  // WebKit cannot be answered with a redirect status by a route, so the page
  // sends the browser on by itself.
  await page.route("**/v1/session/google**", (route) => {
    const address = route.request().url();
    googleStarts.push(address);
    session = true;
    account = { ...account, signedInWith: "google" };

    const home = JSON.stringify(new URL("/", page.url()).toString());

    return route.fulfill({
      status: 200,
      contentType: "text/html",
      body: `<!doctype html><script>location.replace(${home});</script>`,
    });
  });

  return {
    isSignedIn: () => session,
    googleStarts,
    registrations,
    resetRequests,
    changes,
  };
};

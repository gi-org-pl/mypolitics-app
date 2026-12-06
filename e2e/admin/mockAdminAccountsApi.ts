import type { Page, Route } from "@playwright/test";

// Fictional accounts of the admin list.
export const ADMIN_ACCOUNTS = [
  {
    id: "7c1e3a5b-0001-4d2f-8a6b-1c3e5a7b9d0f",
    email: "ala.nowak@example.com",
    name: "Ala Nowak",
    roles: ["CREATOR", "ADMIN"],
    status: "ACTIVE",
    emailVerified: true,
    mfaEnabled: true,
    createdAt: "2026-03-04",
  },
  {
    id: "7c1e3a5b-0002-4d2f-8a6b-1c3e5a7b9d0f",
    email: "piotr.wisniewski@example.com",
    name: "Piotr Wiśniewski",
    roles: ["CREATOR"],
    status: "SUSPENDED",
    emailVerified: true,
    mfaEnabled: false,
    createdAt: "2026-05-18",
  },
];

const answer = (route: Route, status: number, body?: unknown) =>
  route.fulfill({
    status,
    headers: {
      "access-control-allow-origin": route.request().headers().origin ?? "*",
      "access-control-allow-credentials": "true",
      "access-control-allow-methods": "GET, OPTIONS",
      "access-control-allow-headers": "Content-Type, Authorization",
      "content-type": "application/json",
    },
    body: body === undefined ? "" : JSON.stringify(body),
  });

// The account list of the API (GET /v1/account), which filters by status as
// the API does. Returns the queries it was asked, in their order.
export const mockAdminAccountsApi = async (page: Page) => {
  const queries: URLSearchParams[] = [];

  await page.route(
    (url) => url.pathname.endsWith("/v1/account"),
    (route) => {
      if (route.request().method() === "OPTIONS") return answer(route, 204);

      const query = new URL(route.request().url()).searchParams;
      const status = query.get("status");
      const accounts = ADMIN_ACCOUNTS.filter(
        (account) => !status || account.status === status,
      );

      queries.push(query);

      return answer(route, 200, {
        data: accounts,
        meta: {
          page: 1,
          pageSize: Number(query.get("pageSize")),
          totalCount: accounts.length,
          totalPages: 1,
        },
      });
    },
  );

  return queries;
};

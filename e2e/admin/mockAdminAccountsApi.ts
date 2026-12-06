import type { Page, Route } from "@playwright/test";

import { ADMIN_ACCOUNT } from "./mockAdminApi";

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
      "access-control-allow-methods": "GET, PUT, DELETE, OPTIONS",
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

// The signed-in admin of mockAdminApi as the admin endpoints describe an
// account: the name a history entry of theirs is read by.
const ACTING_ADMIN = {
  id: ADMIN_ACCOUNT.id,
  email: ADMIN_ACCOUNT.email,
  name: ADMIN_ACCOUNT.name,
  roles: ADMIN_ACCOUNT.roles,
  status: ADMIN_ACCOUNT.status,
  emailVerified: true,
  mfaEnabled: false,
  createdAt: ADMIN_ACCOUNT.createdAt,
};

// One account of the list and what its view asks: the account
// (GET /v1/account/:id), its history (GET /v1/account/:id/audit), and its
// status (PUT /v1/account/:id/status), which the signed-in admin changes -
// the history then starts with the step. The admin is read by id too, for
// their name in the history. Returns the bodies of the status changes.
export const mockAdminAccountApi = async (
  page: Page,
  account: (typeof ADMIN_ACCOUNTS)[number],
) => {
  let current = { ...account };
  const history: unknown[] = [];
  const changes: unknown[] = [];

  await page.route(
    (url) => url.pathname.endsWith(`/v1/account/${account.id}`),
    (route) =>
      route.request().method() === "OPTIONS"
        ? answer(route, 204)
        : answer(route, 200, current),
  );
  await page.route(
    (url) => url.pathname.endsWith(`/v1/account/${ACTING_ADMIN.id}`),
    (route) =>
      route.request().method() === "OPTIONS"
        ? answer(route, 204)
        : answer(route, 200, ACTING_ADMIN),
  );
  await page.route(
    (url) => url.pathname.endsWith(`/v1/account/${account.id}/audit`),
    (route) =>
      route.request().method() === "OPTIONS"
        ? answer(route, 204)
        : answer(route, 200, {
            data: history,
            meta: {
              page: 1,
              pageSize: 20,
              totalCount: history.length,
              totalPages: history.length > 0 ? 1 : 0,
            },
          }),
  );
  await page.route(
    (url) => url.pathname.endsWith(`/v1/account/${account.id}/status`),
    (route) => {
      if (route.request().method() === "OPTIONS") return answer(route, 204);

      const body = route.request().postDataJSON() as {
        status: string;
        reason: string;
      };

      changes.push(body);
      history.unshift({
        id: `entry-${changes.length}`,
        actorAccountId: ACTING_ADMIN.id,
        targetAccountId: account.id,
        action: body.status === "SUSPENDED" ? "SUSPENDED" : "REINSTATED",
        reason: body.reason,
        details: { previous: current.status, next: body.status },
        createdAt: new Date().toISOString(),
      });
      current = { ...current, status: body.status };

      return answer(route, 200, current);
    },
  );

  return changes;
};

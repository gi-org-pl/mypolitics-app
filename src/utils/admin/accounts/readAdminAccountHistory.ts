import type { AxiosInstance } from "axios";

import { ADMIN_AUDIT_PAGE_SIZE } from "@/constants/admin";
import { getAdminAccount } from "@/services/admin/client/getAdminAccount";
import { listAccountAudit } from "@/services/admin/client/listAccountAudit";
import { listAdminSurveys } from "@/services/admin/client/listAdminSurveys";
import type { AdminAccountHistoryState } from "@/types/admin";
import { toAdminRefusal } from "@/utils/admin/access/toAdminRefusal";

// A page of the history of an account, with the names of the other
// accounts it mentions - each read once (GET /v1/account/:id) - and the
// titles of its quizzes, from the admin list of quizzes, read only when the
// page has a quiz. A name or title that could not be read is left out; only
// the page itself failing fails the history, naming the refusal when the API
// refused the panel.
export const readAdminAccountHistory = async (
  http: AxiosInstance,
  accountId: string,
  page: number,
  signal?: AbortSignal,
): Promise<Exclude<AdminAccountHistoryState, { kind: "loading" }>> => {
  const audit = await listAccountAudit(
    http,
    accountId,
    { page, pageSize: ADMIN_AUDIT_PAGE_SIZE },
    signal,
  );

  if (audit.kind !== "listed")
    return { kind: "failed", refusal: toAdminRefusal(audit.kind) };

  const { entries, totalPages } = audit.page;
  const others = [
    ...new Set(
      entries.flatMap(({ actorAccountId, targetAccountId }) => [
        actorAccountId,
        targetAccountId,
      ]),
    ),
  ].filter((id): id is string => Boolean(id) && id !== accountId);
  const hasQuiz = entries.some(({ surveyId }) => surveyId);

  const [accounts, surveys] = await Promise.all([
    Promise.all(others.map((id) => getAdminAccount(http, id, signal))),
    hasQuiz ? listAdminSurveys(http, signal) : undefined,
  ]);

  const names = Object.fromEntries(
    accounts.flatMap((outcome) =>
      outcome.kind === "read"
        ? [[outcome.account.id, outcome.account.name ?? outcome.account.email]]
        : [],
    ),
  );
  const titles = Object.fromEntries(
    surveys?.kind === "listed"
      ? surveys.surveys.flatMap(({ id, title }) =>
          entries.some(({ surveyId }) => surveyId === id) ? [[id, title]] : [],
        )
      : [],
  );

  return {
    kind: "ready",
    history: { entries, page, totalPages, names, titles },
  };
};

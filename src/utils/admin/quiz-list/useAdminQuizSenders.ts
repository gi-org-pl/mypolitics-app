import { useEffect, useRef, useState } from "react";

import { getAdminAccount } from "@/services/admin/client/getAdminAccount";
import { getAdminHttpClient } from "@/services/admin/client/getAdminHttpClient";
import type { AdminAccountOutcome } from "@/types/admin";
import { toAdminRefusal } from "@/utils/admin/access/toAdminRefusal";

type AccountLoader = (
  accountId: string,
  signal: AbortSignal,
) => Promise<AdminAccountOutcome>;

const readAccount: AccountLoader = (accountId, signal) =>
  getAdminAccount(getAdminHttpClient(), accountId, signal);

const NO_NAMES: ReadonlyMap<string, string> = new Map();

// The names of the accounts that sent these quizzes, by account id; an
// account without a name goes by its e-mail. The API decides who may know
// them: the first account is asked for alone, and a refusal ends the asking
// quietly. An account that could not be read has no name. Each account is
// asked for once.
export const useAdminQuizSenders = (
  accountIds: readonly string[],
  load: AccountLoader = readAccount,
): { names: ReadonlyMap<string, string>; isRefused: boolean } => {
  const [names, setNames] = useState(NO_NAMES);
  const [isRefused, setIsRefused] = useState(false);
  const read = useRef(new Set<string>());
  const wanted = [...new Set(accountIds)].sort().join(",");

  useEffect(() => {
    const controller = new AbortController();
    const readName = async (id: string) => {
      const outcome = await load(id, controller.signal);

      if (controller.signal.aborted) return true;
      if (toAdminRefusal(outcome.kind)) return false;

      read.current.add(id);

      if (outcome.kind === "read") {
        const { name, email } = outcome.account;

        setNames((known) => new Map(known).set(id, name ?? email));
      }

      return true;
    };
    const readNames = async () => {
      const [first, ...others] = wanted
        .split(",")
        .filter((id) => id && !read.current.has(id));

      if (first === undefined) return;

      if (await readName(first)) {
        if (!controller.signal.aborted) await Promise.all(others.map(readName));
      } else setIsRefused(true);
    };

    if (!isRefused) readNames();

    return () => controller.abort();
  }, [wanted, load, isRefused]);

  return { names, isRefused };
};

import type { AxiosInstance } from "axios";

import { getCurrentAccount } from "@/services/auth/client/getCurrentAccount";
import type { MyQuizAccountCheck } from "@/types/my-quizzes";

// Whether the API answers and still knows the author: asked after a send
// that failed without a reason, to tell one quiz that does not go through
// from a connection or a session that is gone.
export const checkAccount = (
  http: AxiosInstance,
): Promise<MyQuizAccountCheck> =>
  getCurrentAccount(http).then(
    (account) => (account ? "signed-in" : "signed-out"),
    () => "unreachable",
  );

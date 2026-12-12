import { isHttpsAddress } from "@/utils/url/isHttpsAddress";

// What an admin typed into an image field of the quiz: nothing, an address
// the API refuses (it takes https only), or the address to try, without the
// spaces around it.
export type QuizImageAddress =
  | { kind: "empty" }
  | { kind: "not-https" }
  | { kind: "https"; address: string };

export const readQuizImageAddress = (text: string): QuizImageAddress => {
  const address = text.trim();

  if (address === "") return { kind: "empty" };

  return isHttpsAddress(address)
    ? { kind: "https", address }
    : { kind: "not-https" };
};

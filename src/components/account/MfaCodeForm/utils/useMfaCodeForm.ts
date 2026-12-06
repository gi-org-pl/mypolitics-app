import { type FormEvent, useEffect, useRef, useState } from "react";
import type { MfaCode } from "@/types/auth";
import type {
  MfaCodeError,
  MfaCodeIssue,
  MfaMethod,
} from "../MfaCodeForm.types";

interface MfaCodeFormOptions {
  method: MfaMethod;
  isLocked: boolean; // a code is on its way: a press does nothing
  error?: MfaCodeError; // why the last code sent did not sign in
  onSubmit: (code: MfaCode) => void;
}

// The code field of the two-step sign-in. The app's code is six digits; the
// spaces some apps show in the middle are dropped. A recovery code goes out
// as typed, without the spaces around it. The field is emptied and focused
// whenever the kind of code changes, and it is focused when the step opens:
// the person came here to type the code. The field is locked while a code
// is on its way, which takes the focus away from it; when the answer is an
// error, the focus goes back to the field, so the error tied to it is read
// and the next code can be typed at once.
export const useMfaCodeForm = ({
  method,
  isLocked,
  error,
  onSubmit,
}: MfaCodeFormOptions) => {
  const [code, setCodeValue] = useState("");
  const [issue, setIssue] = useState<MfaCodeIssue>();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setCodeValue("");
    setIssue(undefined);
    inputRef.current?.focus();
  }, [method]);

  useEffect(() => {
    if (!isLocked && error) inputRef.current?.focus();
  }, [isLocked, error]);

  const setCode = (value: string) => {
    setCodeValue(value);
    setIssue(undefined);
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isLocked) return;

    if (method === "app") {
      const digits = code.replace(/\s/g, "");
      if (/^\d{6}$/.test(digits)) {
        onSubmit({ code: digits });
        return;
      }
      setIssue("app-code-malformed");
    } else {
      const recoveryCode = code.trim();
      if (recoveryCode !== "") {
        onSubmit({ recoveryCode });
        return;
      }
      setIssue("recovery-code-missing");
    }
    inputRef.current?.focus();
  };

  return { code, issue, inputRef, setCode, submit };
};

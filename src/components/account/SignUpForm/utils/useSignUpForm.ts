import { type FormEvent, useEffect, useId, useRef, useState } from "react";
import type { SignUpIssues, SignUpValues } from "../SignUpForm.types";
import { getSignUpIssues } from "./getSignUpIssues";

interface SignUpFormOptions {
  isLocked: boolean; // a registration is on its way: a press does nothing
  apiIssues?: SignUpIssues;
  onSubmit: (values: SignUpValues) => void;
}

// The fields of the registration and its press. What is wrong is found on
// the press - or comes from the API - shown under each field and the first
// one focused; changing a field takes its message away. A press with
// nothing wrong hands the values out, the name and the address without the
// spaces around them, with the captcha token when there is one.
export const useSignUpForm = ({
  isLocked,
  apiIssues,
  onSubmit,
}: SignUpFormOptions) => {
  const [name, setNameValue] = useState("");
  const [email, setEmailValue] = useState("");
  const [password, setPasswordValue] = useState("");
  const [isAgeDeclared, setAgeValue] = useState(false);
  const [hasAcceptedTerms, setTermsValue] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string>();
  const [issues, setIssues] = useState<SignUpIssues>({});
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const baseId = useId();
  const consentIds = {
    age: `${baseId}-age`,
    ageMessage: `${baseId}-age-message`,
    terms: `${baseId}-terms`,
    termsSentence: `${baseId}-terms-sentence`,
    termsMessage: `${baseId}-terms-message`,
  };

  useEffect(() => {
    if (apiIssues) setIssues(apiIssues);
  }, [apiIssues]);

  const clear = (key: keyof SignUpIssues) =>
    setIssues((current) => ({ ...current, [key]: undefined }));

  const focusFirst = (found: SignUpIssues) => {
    if (found.name) nameRef.current?.focus();
    else if (found.email) emailRef.current?.focus();
    else if (found.password) passwordRef.current?.focus();
    else if (found.age) document.getElementById(consentIds.age)?.focus();
    else if (found.terms) document.getElementById(consentIds.terms)?.focus();
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isLocked) return;

    const found = getSignUpIssues({
      name,
      email,
      password,
      isAgeDeclared,
      hasAcceptedTerms,
    });
    if (found) {
      setIssues(found);
      focusFirst(found);
      return;
    }
    setIssues({});
    onSubmit({
      name: name.trim(),
      email: email.trim(),
      password,
      ...(captchaToken ? { captchaToken } : {}),
    });
  };

  return {
    name,
    email,
    password,
    isAgeDeclared,
    hasAcceptedTerms,
    captchaToken,
    issues,
    consentIds,
    nameRef,
    emailRef,
    passwordRef,
    setName: (value: string) => {
      setNameValue(value);
      clear("name");
    },
    setEmail: (value: string) => {
      setEmailValue(value);
      clear("email");
    },
    setPassword: (value: string) => {
      setPasswordValue(value);
      clear("password");
    },
    setIsAgeDeclared: (value: boolean) => {
      setAgeValue(value);
      clear("age");
    },
    setHasAcceptedTerms: (value: boolean) => {
      setTermsValue(value);
      clear("terms");
    },
    setCaptchaToken,
    submit,
  };
};

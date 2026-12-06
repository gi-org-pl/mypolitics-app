import { act, renderHook } from "@testing-library/react";
import type { FormEvent } from "react";
import { describe, expect, it, vi } from "vitest";

import type { SignUpIssues } from "../SignUpForm.types";
import { useSignUpForm } from "./useSignUpForm";

const pressEvent = () =>
  ({ preventDefault: vi.fn() }) as unknown as FormEvent<HTMLFormElement>;

const renderForm = (isLocked = false, apiIssues?: SignUpIssues) => {
  const onSubmit = vi.fn();
  const hook = renderHook(
    ({ issues }: { issues?: SignUpIssues }) =>
      useSignUpForm({ isLocked, apiIssues: issues, onSubmit }),
    { initialProps: { issues: apiIssues } },
  );

  return { ...hook, onSubmit };
};

const fillIn = (result: { current: ReturnType<typeof useSignUpForm> }) => {
  act(() => {
    result.current.setName(" Ala ");
    result.current.setEmail(" ala.nowak@example.com ");
    result.current.setPassword("a-long-password");
    result.current.setIsAgeDeclared(true);
    result.current.setHasAcceptedTerms(true);
  });
};

describe("useSignUpForm", () => {
  describe("given an empty form", () => {
    it("finds what is missing and sends nothing", () => {
      const { result, onSubmit } = renderForm();

      act(() => result.current.submit(pressEvent()));

      expect(result.current.issues).toMatchObject({
        name: "name-missing",
        email: "email-missing",
        password: "password-missing",
        age: true,
        terms: true,
      });
      expect(onSubmit).not.toHaveBeenCalled();
    });

    it("takes a message away when its field changes", () => {
      const { result } = renderForm();

      act(() => result.current.submit(pressEvent()));
      act(() => {
        result.current.setName("A");
        result.current.setIsAgeDeclared(true);
      });

      expect(result.current.issues.name).toBeUndefined();
      expect(result.current.issues.age).toBeUndefined();
      expect(result.current.issues.terms).toBe(true);
    });
  });

  describe("given a filled form", () => {
    it("hands the values out without the spaces around them", () => {
      const { result, onSubmit } = renderForm();

      fillIn(result);
      act(() => result.current.submit(pressEvent()));

      expect(onSubmit).toHaveBeenCalledWith({
        name: "Ala",
        email: "ala.nowak@example.com",
        password: "a-long-password",
      });
    });

    it("adds the captcha token when there is one", () => {
      const { result, onSubmit } = renderForm();

      fillIn(result);
      act(() => result.current.setCaptchaToken("token-1"));
      act(() => result.current.submit(pressEvent()));

      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({ captchaToken: "token-1" }),
      );
    });
  });

  describe("given fields the API refused", () => {
    it("shows them", () => {
      const { result, rerender } = renderForm();

      rerender({ issues: { email: "email-malformed" } });

      expect(result.current.issues.email).toBe("email-malformed");
    });
  });

  describe("given a registration on its way", () => {
    it("does nothing on a press", () => {
      const { result, onSubmit } = renderForm(true);

      fillIn(result);
      act(() => result.current.submit(pressEvent()));

      expect(onSubmit).not.toHaveBeenCalled();
    });
  });
});

import { i18n } from "@lingui/core";
import { describe, expect, it } from "vitest";

import type { PageHead } from "@/types/document";

import {
  EDITOR_DRAFT_HEAD,
  EDITOR_LANDING_CREATORS_HEAD,
  EDITOR_LANDING_HEAD,
  EDITOR_LANDING_ORGANISATIONS_HEAD,
  EDITOR_LANDING_TEACHERS_HEAD,
  EDITOR_LANDING_YOUTH_COUNCILS_HEAD,
  EDITOR_NEW_HEAD,
  EDITOR_TRY_HEAD,
  EDU_GUIDE_HEAD,
  EDU_HEAD,
  EDU_SURVEY_HEAD,
  HOME_HEAD,
  LOGIN_HEAD,
  MY_QUIZZES_HEAD,
  NOT_FOUND_HEAD,
  PASSWORD_RESET_HEAD,
  QUIZ_HEADS,
  QUIZ_LIST_HEAD,
  RESULT_HEAD,
  SIGN_UP_HEAD,
  VERIFY_EMAIL_HEAD,
} from "./page-heads";
import { QUIZ_PROJECT_IDS } from "./quiz";

const HEADS: [string, PageHead][] = [
  ["home", HOME_HEAD],
  ["quiz list", QUIZ_LIST_HEAD],
  ["educational section", EDU_HEAD],
  ["guide", EDU_GUIDE_HEAD],
  ["survey", EDU_SURVEY_HEAD],
  ["editor landing", EDITOR_LANDING_HEAD],
  ["editor landing for organisations", EDITOR_LANDING_ORGANISATIONS_HEAD],
  ["editor landing for creators", EDITOR_LANDING_CREATORS_HEAD],
  ["editor landing for youth councils", EDITOR_LANDING_YOUTH_COUNCILS_HEAD],
  ["editor landing for teachers", EDITOR_LANDING_TEACHERS_HEAD],
  ["author's list", MY_QUIZZES_HEAD],
  ["new quiz", EDITOR_NEW_HEAD],
  ["draft", EDITOR_DRAFT_HEAD],
  ["try of a draft", EDITOR_TRY_HEAD],
  ["login", LOGIN_HEAD],
  ["sign-up", SIGN_UP_HEAD],
  ["password reset", PASSWORD_RESET_HEAD],
  ["e-mail confirmation", VERIFY_EMAIL_HEAD],
  ["not found", NOT_FOUND_HEAD],
  ["result", RESULT_HEAD],
  ...Object.entries(QUIZ_HEADS).map(([slug, head]): [string, PageHead] => [
    `quiz ${slug}`,
    head,
  ]),
];

describe("page heads", () => {
  describe.each(HEADS)("given the head of the %s page", (_, head) => {
    it("has a description of 50 to 160 characters", () => {
      const { length } = i18n._(head.description);

      expect(length).toBeGreaterThanOrEqual(50);
      expect(length).toBeLessThanOrEqual(160);
    });

    it("has a title", () => {
      expect(i18n._(head.title).trim()).not.toBe("");
    });
  });

  it("gives every page a title of its own", () => {
    const titles = HEADS.map(([, head]) => i18n._(head.title));

    expect(new Set(titles).size).toBe(titles.length);
  });

  describe("given the quizzes that have a page", () => {
    it("has the head of each of them, and of no other", () => {
      expect(Object.keys(QUIZ_HEADS).sort()).toEqual(
        Object.keys(QUIZ_PROJECT_IDS).sort(),
      );
    });
  });
});

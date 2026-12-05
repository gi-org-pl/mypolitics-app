import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import type { EditorDraftValue } from "@/types/editor";

import { EditorDraftContext } from "./editorDraftContext";
import { useEditorDraft } from "./useEditorDraft";

describe("useEditorDraft()", () => {
  describe("inside the provider's context", () => {
    it("returns its value", () => {
      const value = { status: "saved" } as EditorDraftValue;
      const wrapper = ({ children }: { children: ReactNode }) => (
        <EditorDraftContext value={value}>{children}</EditorDraftContext>
      );

      expect(renderHook(useEditorDraft, { wrapper }).result.current).toBe(
        value,
      );
    });
  });

  describe("outside it", () => {
    it("throws", () => {
      expect(() => renderHook(useEditorDraft)).toThrow(
        "outside EditorDraftProvider",
      );
    });
  });
});

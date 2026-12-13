import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { OrientationFormValues } from "@/types/editor";
import { toOrientationFormLook } from "@/utils/quiz-draft/toOrientationFormLook";

import { useOrientationForm } from "./useOrientationForm";

const initial: OrientationFormValues = {
  name: "Rowerzysta",
  kind: "identity",
  color: 20,
  description: "",
  fullDescription: "",
  website: "",
  ...toOrientationFormLook([]),
};

const ids = {
  name: "name-field",
  website: "website-field",
  party: "party-field",
};

const renderForm = (values = initial) => {
  const onSubmit = vi.fn();
  const view = renderHook(() => useOrientationForm(values, ids, onSubmit));

  return { ...view, onSubmit };
};

const addField = (id: string) => {
  const input = document.createElement("input");

  input.id = id;
  document.body.append(input);

  return input;
};

afterEach(() => {
  document.body.innerHTML = "";
});

describe("useOrientationForm()", () => {
  describe("given the values it opened with", () => {
    it("shows them, no problem and no rename", () => {
      const { result } = renderForm();

      expect(result.current.values).toEqual(initial);
      expect(result.current.isNameMissing).toBe(false);
      expect(result.current.isRenamed).toBe(false);
    });
  });

  describe("when a field changes", () => {
    it("keeps the other values and sees a rename", () => {
      const { result } = renderForm();

      act(() => result.current.set("name", "Piechur"));

      expect(result.current.values).toEqual({ ...initial, name: "Piechur" });
      expect(result.current.isRenamed).toBe(true);
    });
  });

  describe("when sent with valid values", () => {
    it("sends them with the name and the website trimmed", () => {
      const { result, onSubmit } = renderForm();

      act(() => {
        result.current.set("name", " Piechur ");
        result.current.set("website", " https://piechur.pl ");
      });
      act(() => result.current.submit());

      expect(onSubmit).toHaveBeenCalledWith({
        ...initial,
        name: "Piechur",
        website: "https://piechur.pl",
      });
    });
  });

  describe("when sent without a name", () => {
    it("shows the problem, focuses the name and sends nothing", () => {
      const name = addField(ids.name);
      const { result, onSubmit } = renderForm({ ...initial, name: "" });

      expect(result.current.isNameMissing).toBe(false);
      act(() => result.current.submit());

      expect(result.current.isNameMissing).toBe(true);
      expect(name).toHaveFocus();
      expect(onSubmit).not.toHaveBeenCalled();
    });
  });

  describe("when sent with a website that is not https", () => {
    it("shows the problem and focuses the website", () => {
      const website = addField(ids.website);
      const { result, onSubmit } = renderForm({
        ...initial,
        website: "http://rower.pl",
      });

      act(() => result.current.submit());

      expect(result.current.isWebsiteInvalid).toBe(true);
      expect(result.current.isNameMissing).toBe(false);
      expect(website).toHaveFocus();
      expect(onSubmit).not.toHaveBeenCalled();
    });
  });

  describe("when sent with the party look and no party", () => {
    it("shows the problem and focuses the party search", () => {
      const party = addField(ids.party);
      const { result, onSubmit } = renderForm({ ...initial, look: "party" });

      act(() => result.current.submit());

      expect(result.current.isPartyMissing).toBe(true);
      expect(party).toHaveFocus();
      expect(onSubmit).not.toHaveBeenCalled();
    });
  });
});

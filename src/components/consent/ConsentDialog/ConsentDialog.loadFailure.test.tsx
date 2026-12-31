import { fireEvent, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ErrorBoundary } from "@/components/shared/ErrorBoundary/ErrorBoundary";
import { createMemoryStorage } from "@/utils/storage/createMemoryStorage";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ConsentProvider } from "../ConsentProvider/ConsentProvider";
import { ConsentDialog } from "./ConsentDialog";
import { CONSENT_PREFERENCES_LOAD_ERROR } from "./ConsentDialog.constants";
import { loadConsentPreferences } from "./utils/loadConsentPreferences";

vi.mock("./utils/loadConsentPreferences", () => ({
  loadConsentPreferences: vi.fn(),
}));

type Loaded = Awaited<ReturnType<typeof loadConsentPreferences>>;

const load = vi.mocked(loadConsentPreferences);
const resolveWith = (preferences: unknown) =>
  ({ default: preferences }) as Loaded;

const renderDialog = (onError = vi.fn()) =>
  renderWithI18n(
    <MemoryRouter>
      <ErrorBoundary onError={onError}>
        <ConsentProvider storage={createMemoryStorage()}>
          <ConsentDialog />
        </ConsentProvider>
      </ErrorBoundary>
    </MemoryRouter>,
  );

const openPreferences = () =>
  fireEvent.click(
    screen.getByRole("button", { name: "Ustawienia preferencji" }),
  );

describe("<ConsentDialog />, while its preferences are downloaded", () => {
  beforeEach(() => {
    load.mockReset();
    vi.spyOn(console, "error").mockImplementation(() => undefined);
  });

  it("downloads them only when they are asked for, and keeps the question until they are here", async () => {
    let finish: (loaded: Loaded) => void = () => undefined;
    load.mockReturnValue(
      new Promise((resolve) => {
        finish = resolve;
      }),
    );
    renderDialog();
    expect(load).not.toHaveBeenCalled();

    openPreferences();
    expect(load).toHaveBeenCalledOnce();
    expect(
      screen.getByRole("button", { name: "Odrzucam wszystkie" }),
    ).toBeVisible();

    finish(resolveWith(() => "preferences"));
    expect(await screen.findByText("preferences")).toBeInTheDocument();
  });

  it("asks the question again when the download fails, and tries again at the next press", async () => {
    load
      .mockRejectedValueOnce(new Error(CONSENT_PREFERENCES_LOAD_ERROR))
      .mockResolvedValue(resolveWith(() => "preferences"));
    renderDialog();

    openPreferences();
    await waitFor(() => expect(console.error).toHaveBeenCalled());

    openPreferences();
    expect(await screen.findByText("preferences")).toBeInTheDocument();
    expect(load).toHaveBeenCalledTimes(2);
  });

  it("passes an error inside the preferences on", async () => {
    const onError = vi.fn();
    const error = new Error("inside");
    load.mockResolvedValue(
      resolveWith(() => {
        throw error;
      }),
    );
    renderDialog(onError);

    openPreferences();

    await waitFor(() => expect(onError).toHaveBeenCalledWith(error));
  });
});

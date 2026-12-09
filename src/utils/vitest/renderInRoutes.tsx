import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { render } from "@testing-library/react";
import type { ReactElement } from "react";
import { createRoutesStub, useLocation } from "react-router";

const Arrival = () => {
  const { pathname } = useLocation();

  return <p>{`Arrived at ${pathname}`}</p>;
};

// Renders `element` at `from` in an app of React Router's data router - the
// router of the real app, which follows `viewTransition` - with a page at
// each of `to` that says the address it was reached at.
export const renderInRoutes = (
  element: ReactElement,
  to: readonly string[],
  from = "/",
) => {
  const Stub = createRoutesStub([
    { path: from, Component: () => element },
    ...to.map((path) => ({ path, Component: Arrival })),
  ]);

  return render(
    <I18nProvider i18n={i18n}>
      <Stub initialEntries={[from]} />
    </I18nProvider>,
  );
};

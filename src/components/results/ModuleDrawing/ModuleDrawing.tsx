import { useLingui } from "@lingui/react/macro";

import type { ModuleDrawingProps } from "./ModuleDrawing.types";
import { ModuleInfoDialog } from "./ModuleInfoDialog/ModuleInfoDialog";
import { getModuleView } from "./utils/getModuleView";
import { useModuleInfo } from "./utils/useModuleInfo";

// One module of a result: the component of its type, given what the module
// was resolved to. Every card has its info action, which opens the
// explanation of its type and the author's description; no module offers
// statistics, since there is no source of them. With a comparison the
// component is handed the other side as well, and with a group every other
// of the group.
export const ModuleDrawing = ({
  module,
  comparison,
  group,
}: ModuleDrawingProps) => {
  const { t } = useLingui();
  const info = useModuleInfo();
  const { Component, props } = getModuleView(
    module,
    { verifiedLabel: t`Zweryfikowany` },
    comparison,
    group,
  );

  return (
    <>
      <Component {...props} onInfoClick={info.open} />
      <ModuleInfoDialog
        type={module.type}
        title={module.title}
        description={module.description}
        isOpen={info.isOpen}
        onClose={info.close}
      />
    </>
  );
};

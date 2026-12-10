import { useLingui } from "@lingui/react/macro";

import { ADD_MODULE_LINES } from "@/components/editor/AddModuleMenu/AddModuleMenu.constants";
import { AddModuleTile } from "@/components/editor/AddModuleMenu/AddModuleTile/AddModuleTile";
import { RESULT_MODULE_TYPES } from "@/constants/results";
import { doNothing } from "@/utils/function/doNothing";
import { getModuleTypeName } from "@/utils/result-modules/getModuleTypeName";

// The result modules an author picks from, as the tiles of the editor's
// add-module menu draw them, two in a row at every width (the editor shows
// them on a phone only in a sheet).
export const EditorLandingModules = () => {
  const { i18n } = useLingui();

  return (
    <ul className="grid grid-cols-2 gap-2">
      {RESULT_MODULE_TYPES.map((type) => (
        <AddModuleTile
          key={type}
          type={type}
          name={getModuleTypeName(type, i18n)}
          line={i18n._(ADD_MODULE_LINES[type])}
          isAdded={false}
          onAdd={doNothing}
        />
      ))}
    </ul>
  );
};

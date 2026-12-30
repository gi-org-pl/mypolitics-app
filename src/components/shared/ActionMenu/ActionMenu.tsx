import { useMenuPopover } from "@/utils/menu/useMenuPopover";

import type { ActionMenuProps } from "./ActionMenu.types";
import { ActionMenuButton } from "./ActionMenuButton/ActionMenuButton";
import { ActionMenuList } from "./ActionMenuList/ActionMenuList";

// A button and the menu it opens: what else can be done with a thing, or
// where else to go. It stands above a card's stretched link, so pressing it
// never follows it.
export const ActionMenu = ({
  title,
  label,
  items,
  layout,
  isBusy = false,
}: ActionMenuProps) => {
  const menu = useMenuPopover();

  return (
    <div className="relative z-10 shrink-0" onKeyDown={menu.onKeyDown}>
      <ActionMenuButton
        ref={menu.buttonRef}
        title={title}
        label={label}
        layout={layout}
        isBusy={isBusy}
        aria-haspopup="menu"
        aria-expanded={menu.isOpen}
        aria-controls={menu.isOpen ? menu.menuId : undefined}
        onClick={menu.toggle}
      />
      {menu.isOpen && (
        <ActionMenuList
          menuId={menu.menuId}
          menuRef={menu.menuRef}
          title={title}
          items={items}
          layout={layout}
          isFromStart={label !== undefined}
          onClose={menu.close}
        />
      )}
    </div>
  );
};

import type { MenuItemProps } from "@mui/material";
import MenuItem from "@mui/material/MenuItem";
import { createLink } from "@tanstack/react-router";
import { forwardRef } from "react";

interface MUIMenuItemLinkProps extends Omit<MenuItemProps<"a">, "component"> {
  // Add any additional props you want to pass to the MenuItem
}

const MUIMenuItemLinkComponent = forwardRef<
  HTMLAnchorElement,
  MUIMenuItemLinkProps
>((props, ref) => <MenuItem ref={ref} component="a" {...props} />);

export const CustomMenuItem = createLink(MUIMenuItemLinkComponent);

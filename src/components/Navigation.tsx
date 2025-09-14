import MenuIcon from "@mui/icons-material/Menu";
import Avatar from "@mui/material/Avatar";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import Skeleton from "@mui/material/Skeleton";
import { FC, MouseEvent, useState } from "react";

import { useUser } from "../UserContext";
import { CustomMenuItem } from "./MenuItemLink";

import classes from "./Navigation.module.scss";

export const Navigation: FC = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const { user, loading } = useUser();

  const handleMenu = (event: MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const initials = `${user?.name?.[0]}${user?.surname?.[0]}`;

  return (
    <>
      <IconButton
        size="large"
        aria-label="Hlavní nabídka"
        aria-controls="menu-appbar"
        aria-haspopup="true"
        onClick={handleMenu}
        color="inherit"
        className={classes.menuIcon}
      >
        <MenuIcon />
      </IconButton>
      <Menu
        id="menu-appbar"
        anchorEl={anchorEl}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        keepMounted
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        slots={{ list: "div" }}
        slotProps={{ root: { style: { width: 250 } } }}
      >
        <Grid
          sx={{ pt: 2, px: 2 }}
          container
          columnGap={2}
          className={classes.menu}
        >
          <Grid size={{ xs: "auto" }}>
            {loading ? (
              <Skeleton variant="circular" width={35} height={35} />
            ) : (
              <Avatar>{initials}</Avatar>
            )}
          </Grid>
          <Grid size={{ xs: "grow" }} container direction="column">
            {loading ? (
              <>
                <Skeleton variant="text" />
                <Skeleton variant="text" />
              </>
            ) : (
              <>
                <strong className={classes.overflow}>
                  {user?.name} {user?.surname}
                </strong>
                <span className={classes.overflow}>{user?.email}</span>
              </>
            )}
          </Grid>
        </Grid>
        <Divider sx={{ my: 1, mx: 1.5 }} />
        <CustomMenuItem onClick={handleClose} to="/">
          Moje rezervace
        </CustomMenuItem>
        <CustomMenuItem onClick={handleClose} to="/profile">
          Osobní údaje
        </CustomMenuItem>
        <CustomMenuItem onClick={handleClose}>Odhlásit</CustomMenuItem>
      </Menu>
    </>
  );
};

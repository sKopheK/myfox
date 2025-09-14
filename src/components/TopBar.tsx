import MenuIcon from "@mui/icons-material/Menu";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Toolbar from "@mui/material/Toolbar";
import { MouseEvent, useState } from "react";

import { ReactComponent as Logo } from "../assets/myFoxLogo.svg";
import { CustomMenuItem } from "./MenuItemLink";

import classes from "./TopBar.module.scss";

export const TopBar = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleMenu = (event: MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="fixed" elevation={0} className={classes.container}>
        <Toolbar>
          <Box className={classes.logoText}>
            <Logo className={classes.logo} />
            <span className={classes.appTitle}>Rezervační systém</span>
          </Box>
          <div>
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
            >
              <CustomMenuItem onClick={handleClose} to="/">
                Moje rezervace
              </CustomMenuItem>
              <CustomMenuItem onClick={handleClose} to="/profile">
                Osobní údaje
              </CustomMenuItem>
              <MenuItem onClick={handleClose}>Odhlásit</MenuItem>
            </Menu>
          </div>
        </Toolbar>
      </AppBar>
      <Toolbar /> {/* fixes page flow */}
    </Box>
  );
};

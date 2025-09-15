import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import { Link } from "@tanstack/react-router";

import { Navigation } from "./Navigation";

import { ReactComponent as Logo } from "../assets/myFoxLogo.svg";
import classes from "./TopBar.module.scss";

export const TopBar = () => {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="fixed" elevation={0} className={classes.container}>
        <Toolbar>
          <Box component={Link} to="/" className={classes.logoText}>
            <Logo className={classes.logo} />
            <span className={classes.appTitle}>Rezervační systém</span>
          </Box>
          <div>
            <Navigation />
          </div>
        </Toolbar>
      </AppBar>
      <Toolbar /> {/* fixes page flow */}
    </Box>
  );
};

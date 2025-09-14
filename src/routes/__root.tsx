import { createRootRoute, Outlet } from "@tanstack/react-router";
import { TopBar } from "../components/TopBar";

import classes from "../styles/layout.module.scss";

const RootLayout = () => (
  <>
    <TopBar />
    <div className={classes.container}>
      <Outlet />
    </div>
  </>
);

export const Route = createRootRoute({ component: RootLayout });

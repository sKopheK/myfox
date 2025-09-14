import { createRootRoute, Link, Outlet } from '@tanstack/react-router'

const RootLayout = () => (
  <>
    <div className="p-2 flex gap-2">
      <Link to="/">
        Moje rezervace
      </Link>{' '}
      <Link to="/profile">
        Osobní údaje
      </Link>
      <Link to="#">
        Odhlásit
      </Link>
    </div>
    <hr />
    <Outlet />
  </>
)

export const Route = createRootRoute({ component: RootLayout })
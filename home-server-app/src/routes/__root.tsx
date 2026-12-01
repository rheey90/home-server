import type { QueryClient } from '@tanstack/react-query';
import { createRootRouteWithContext, Outlet } from '@tanstack/react-router';
// import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';
import type { AuthContextValue } from '../contexts/AuthContext/AuthContext.value';

interface RouterContext {
  queryClient: QueryClient;
  auth: AuthContextValue;
}

// eslint-disable-next-line react-refresh/only-export-components
const RootLayout = () => (
  <div>
    <Outlet />
    {/* <TanStackRouterDevtools /> */}
  </div>
);

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RootLayout
});

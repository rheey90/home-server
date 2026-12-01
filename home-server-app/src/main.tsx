import {
  createRouter,
  RouterProvider,
  type AnyRouter
} from '@tanstack/react-router';
import { StrictMode, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { routeTree } from './routeTree.gen';
import { QueryClientProvider } from '@tanstack/react-query';
import { ToastContainer } from 'react-toastify';
// import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import resolveAuthState from './common/resolve-auth-state';
import { AuthProvider } from './providers/AuthProvider/AuthProvider';
import { useAuth } from './contexts/AuthContext/useAuth';
import { queryClient } from './common/query-client';

const container = document.getElementById('root')!;
const root = ReactDOM.createRoot(container);

root.render(<div style={{ minHeight: '100vh', background: '#161210' }} />);

// declare module '@tanstack/react-router' {
//   interface Register {
//     router: typeof router;
//   }
// }

async function bootstrap() {
  const { token, user } = await resolveAuthState();

  const router = createRouter({
    routeTree,
    context: {
      queryClient,
      auth: {
        isAuthenticated: !!token,
        token,
        user,
        loggedOut: false,
        login: () => {},
        logout: () => {}
      }
    }
  });

  root.render(
    <StrictMode>
      <AuthProvider initialToken={token} initialUser={user}>
        <QueryClientProvider client={queryClient}>
          <InnerApp router={router} />
          {/* <ReactQueryDevtools initialIsOpen={false} /> */}
        </QueryClientProvider>
        <ToastContainer />
      </AuthProvider>
    </StrictMode>
  );

  function InnerApp<TRouter extends AnyRouter>({
    router
  }: {
    router: TRouter;
  }) {
    const auth = useAuth();

    useEffect(() => {
      router.update({ context: { auth } });
      router.invalidate();
    }, [auth, router]);

    return <RouterProvider router={router} />;
  }
}

bootstrap();

// const rootElement = document.getElementById('root')!;

// if (!rootElement.innerHTML) {
//   const root = ReactDOM.createRoot(rootElement);
// }

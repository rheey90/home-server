import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';
import { PlayerProvider } from '../providers/PlayerProvider/PlayerProvider';
import MiniPlayerBar from '../components/MiniPlayerBar/MiniPlayerBar';
import QueuePanel from '../components/QueuePanel/QueuePanel';

// eslint-disable-next-line react-refresh/only-export-components
function AuthenticatedLayout() {
  return (
    <PlayerProvider>
      <Outlet />
      <MiniPlayerBar />
      <QueuePanel />
    </PlayerProvider>
  );
}

export const Route = createFileRoute('/_authenticated')({
  beforeLoad: ({ context }) => {
    if (!context.auth.isAuthenticated) {
      throw redirect({
        to: '/login'
      });
    }
  },
  component: AuthenticatedLayout
});

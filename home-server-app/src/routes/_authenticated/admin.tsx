import { createFileRoute, redirect } from '@tanstack/react-router';
import notify from '../../common/toast-notify';
import Header from '../../components/Header/Header';
import {
  ADMIN_HEADER_LINKS,
  ADMIN_TAB_BUTTONS
} from '../../page-props/admin.props';
import AdminUserDataDisplay from '../../components/AdminUserDataDisplay/AdminUserDataDisplay';
import AdminSongDataDisplay from '../../components/AdminSongDataDisplay/AdminSongDataDisplay';
import TabContext from '../../UI/TabContext/TabContext';

// eslint-disable-next-line react-refresh/only-export-components
function Admin() {
  const componentToBeDisplayed = [
    <AdminUserDataDisplay />,
    <AdminSongDataDisplay />
  ];

  return (
    <>
      <Header links={ADMIN_HEADER_LINKS} />
      <TabContext
        tabButtons={ADMIN_TAB_BUTTONS}
        components={componentToBeDisplayed}
      />
    </>
  );
}

export const Route = createFileRoute('/_authenticated/admin')({
  beforeLoad: ({ context }) => {
    const user = context.auth.user;

    const role = user!.role;

    if (role !== 'ADMIN') {
      notify('Unauthorized');

      throw redirect({
        to: '/home'
      });
    }
  },
  component: Admin
});

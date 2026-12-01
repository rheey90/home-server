import { createFileRoute } from '@tanstack/react-router';
import Header from '../../components/Header/Header';
import {
  PROFILE_HEADER_LINKS,
  PROFILE_TAB_BUTTONS
} from '../../page-props/profile.props';
import ProfilePasswordForm from '../../components/ProfilePasswordForm/ProfilePasswordForm';
import TabContext from '../../UI/TabContext/TabContext';
import ProfileSongDataDisplay from '../../components/ProfileSongDataDisplay/ProfileSongDataDisplay';

// eslint-disable-next-line react-refresh/only-export-components
function Profile() {
  const componentToBeDisplayed = [
    <ProfilePasswordForm />,
    <ProfileSongDataDisplay />
  ];

  return (
    <>
      <Header links={PROFILE_HEADER_LINKS} />
      <TabContext
        tabButtons={PROFILE_TAB_BUTTONS}
        components={componentToBeDisplayed}
      />
    </>
  );
}

export const Route = createFileRoute('/_authenticated/profile')({
  component: Profile
});

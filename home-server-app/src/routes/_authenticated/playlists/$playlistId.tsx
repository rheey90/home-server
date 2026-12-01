import { createFileRoute, redirect } from '@tanstack/react-router';
import notify from '../../../common/toast-notify';
import Header from '../../../components/Header/Header';
import { PLAYLIST_HEADER_LINKS } from '../../../page-props/playlist.props';
import { queryOptions, useQuery } from '@tanstack/react-query';
import { Fetch } from '../../../common/fetch';
import type { PlaylistItemFindManyResDto } from '../../../page-types/playlist.types';
import { useEffect, useState } from 'react';
import dismiss from '../../../common/toast-dismiss';
import PlaylistItems from '../../../components/PlaylistItems/PlaylistItems';
import EditPlaylist from '../../../components/EditPlaylist/EditPlaylist';
import { queryClient } from '../../../common/query-client';

// eslint-disable-next-line react-refresh/only-export-components
function Playlist() {
  // Separate editing and non-editing to different components.
  const { playlistId } = Route.useParams();

  const { isPending, isSuccess, isError, data, error } = useQuery(
    playlistQueryOption(playlistId)
  );

  const [isEditingMode, setIsEditingMode] = useState<boolean>(false);

  useEffect(() => {
    if (isError && error) {
      notify(error.message);
    }

    return () => dismiss();
  }, [isSuccess, isError, data, error]);

  function handleSetIsEditing(): void {
    setIsEditingMode(!isEditingMode);
  }

  const playlistItems = isSuccess ? data.data : [];

  return (
    <div className="flex flex-col justify-center items-center gap-30">
      <Header links={PLAYLIST_HEADER_LINKS} />
      {isPending ? (
        <div className="flex justify-end w-500 gap-8">
          <p className="text-[1.5rem] text-white">Loading playlist...</p>
        </div>
      ) : isEditingMode ? (
        <EditPlaylist
          playlistId={playlistId}
          playlistItems={playlistItems}
          setIsEditingMode={handleSetIsEditing}
        />
      ) : (
        <PlaylistItems
          playlistId={playlistId}
          playlistItems={playlistItems}
          setIsEditingMode={handleSetIsEditing}
        />
      )}
    </div>
  );
}

const playlistQueryOption = (playlistId: string) =>
  queryOptions({
    queryKey: ['playlist', playlistId],
    queryFn: async () => {
      const data = await Fetch.get<PlaylistItemFindManyResDto>(
        `playlist-item/${playlistId}`,
        true
      );

      return data;
    }
  });

export const Route = createFileRoute('/_authenticated/playlists/$playlistId')({
  beforeLoad: ({ context }) => {
    if (!context.auth.token) {
      if (!context.auth.loggedOut) {
        notify('Please log in.');
      }

      throw redirect({
        to: '/login'
      });
    }
  },
  loader: async ({ params }) => {
    const playlistId = params.playlistId;

    const data = await queryClient.ensureQueryData(
      playlistQueryOption(playlistId)
    );

    return data;
  },
  component: Playlist
});

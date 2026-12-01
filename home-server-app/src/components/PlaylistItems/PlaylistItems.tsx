import { useMutation } from '@tanstack/react-query';
import { usePlayer } from '../../contexts/PlayerContext/usePlayer';
import Divider from '../../UI/Divider/Divider';
import SmallButton from '../../UI/SmallButton/SmallButton';
import TextWithSubtext from '../../UI/TextWithSubtext/TextWithSubtext';
import DataDisplayContainer from '../DataDisplayContainer/DataDisplayContainer';
import type { PlaylistItemsProps } from './PlaylistItems.interface';
import { Fetch } from '../../common/fetch';
import type { BaseResDto } from '../../page-types/common.types';
import notify from '../../common/toast-notify';
import { useNavigate } from '@tanstack/react-router';

function PlaylistItems({
  playlistId,
  playlistItems,
  setIsEditingMode
}: PlaylistItemsProps) {
  const navigate = useNavigate();

  const { playTrackFromList } = usePlayer();

  const mutation = useMutation({
    mutationFn: () => Fetch.delete<BaseResDto>(`playlist/${playlistId}`, true),
    onSuccess: () => {
      notify('Playlist deleted.');

      setTimeout(() => {
        navigate({ to: '/playlists' });
      }, 2000);
    },
    onError: (error) => {
      notify(error.message ? error.message : 'Unknown error.');
    }
  });

  const buttonActive = playlistItems.length > 0 ? false : true;

  function handlePlayClick(): void {
    playTrackFromList(playlistItems[0].id, playlistItems);
  }

  function handleEditClick(): void {
    setIsEditingMode();
  }

  function handleDeleteClick(): void {
    mutation.mutate();
  }

  return (
    <>
      <div className="flex justify-end w-500 gap-8">
        <SmallButton
          buttonText="Play"
          buttonType="button"
          disabled={buttonActive}
          onClick={handlePlayClick}
        />
        <SmallButton
          buttonText="Edit"
          buttonType="button"
          disabled={buttonActive}
          onClick={handleEditClick}
        />
        <SmallButton
          buttonText="Delete"
          buttonType="button"
          disabled={false}
          onClick={handleDeleteClick}
        />
      </div>
      <DataDisplayContainer>
        {playlistItems.length > 0 ? (
          playlistItems.map((item) => {
            return (
              <div key={item.id}>
                <div className="mb-10">
                  <TextWithSubtext
                    text={`${item.artist} - ${item.title}`}
                    subtext={item.album}
                  />
                </div>
                <Divider />
              </div>
            );
          })
        ) : (
          <p className="text-[1.5rem] text-white">This playlist is empty.</p>
        )}
      </DataDisplayContainer>
    </>
  );
}

export default PlaylistItems;

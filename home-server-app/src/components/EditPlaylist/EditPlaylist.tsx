import { useState } from 'react';
import SmallButton from '../../UI/SmallButton/SmallButton';
import SortableItem from '../../UI/SortableItem/SortableItem';
import DataDisplayContainer from '../DataDisplayContainer/DataDisplayContainer';
import type { EditPlaylistProps } from './EditPlaylist.interface';
import { DragDropProvider } from '@dnd-kit/react';
import { move } from '@dnd-kit/helpers';
import type { PlaylistItemWithSong } from '../../models/playlistItem.model';
import type {
  PlaylistItemsToBeDeleted,
  PlaylistItemUpdateReqDto,
  PlaylistItemUpdateResDto
} from '../../page-types/playlist.types';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Fetch } from '../../common/fetch';
import notify from '../../common/toast-notify';

function EditPlaylist({
  playlistId,
  playlistItems,
  setIsEditingMode
}: EditPlaylistProps) {
  const queryClient = useQueryClient();

  const [items, setItems] = useState<PlaylistItemWithSong[]>(playlistItems);
  const [deleteDtos, setDeleteDtos] = useState<PlaylistItemsToBeDeleted[]>([]);

  function handleSaveClick(): void {
    const upsertDtos = items.map((item, idx) => {
      return {
        playlistId: item.playlistId,
        songId: item.songId,
        position: idx + 1
      };
    });

    const body = {
      deleteDtos,
      upsertDtos
    };

    mutation.mutate(body);
  }

  function handleResetClick(): void {
    setItems(playlistItems);
  }

  function handleCancelClick(): void {
    setIsEditingMode();
  }

  function handleXClick(id: string, index: number): void {
    const itemsCopy = [...items];

    itemsCopy.splice(index, 1);

    setItems(itemsCopy);

    const deleteDtosCopy = [...deleteDtos];

    deleteDtosCopy.push({ id });

    setDeleteDtos(deleteDtosCopy);
  }

  const mutation = useMutation({
    mutationFn: (body: PlaylistItemUpdateReqDto) =>
      Fetch.put<PlaylistItemUpdateReqDto, PlaylistItemUpdateResDto>(
        'playlist-item',
        true,
        body
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['playlist', playlistId] });

      setTimeout(() => {
        setIsEditingMode();
      }, 2000);
    },
    onError: (error) => notify(error.message)
  });

  return (
    <>
      <div className="flex justify-end w-500 gap-8">
        <SmallButton
          buttonText="Save"
          buttonType="button"
          disabled={false}
          onClick={handleSaveClick}
        />
        <SmallButton
          buttonText="Reset"
          buttonType="button"
          disabled={false}
          onClick={handleResetClick}
        />
        <SmallButton
          buttonText="Cancel"
          buttonType="button"
          disabled={false}
          onClick={handleCancelClick}
        />
      </div>
      <DataDisplayContainer>
        <DragDropProvider
          onDragOver={(event) => {
            setItems((items) => move(items, event));
          }}
        >
          {items.map((item, idx) => {
            return (
              <SortableItem
                key={item.id}
                id={item.id}
                index={idx}
                text={`${item.artist} - ${item.title}`}
                subtext={item.album}
                onClick={() => handleXClick(item.id, idx)}
              />
            );
          })}
        </DragDropProvider>
      </DataDisplayContainer>
    </>
  );
}

export default EditPlaylist;

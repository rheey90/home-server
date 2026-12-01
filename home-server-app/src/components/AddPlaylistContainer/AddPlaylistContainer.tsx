import type { AddPlaylistContainerProps } from './AddPlaylistContainer.interface';
import AddToPlaylist from '../AddToPlaylist/AddToPlaylist';
import { useState } from 'react';
import AddNewPlaylist from '../AddNewPlaylist/AddNewPlaylist';

function AddPlaylistContainer({
  songId,
  setIsModalOpen
}: AddPlaylistContainerProps) {
  const [componentToShowIndex, setComponentToShowIndex] = useState<number>(0);

  const components = [
    <AddToPlaylist
      songId={songId}
      setIsModalOpen={setIsModalOpen}
      setComponentToShowIndex={handleComponentChange}
    />,
    <AddNewPlaylist
      setIsModalOpen={setIsModalOpen}
      setComponentToShowIndex={handleComponentChange}
    />
  ];

  function handleComponentChange(index: number): void {
    setComponentToShowIndex(index);
  }

  return (
    <div className="w-300 min-h-300">{components[componentToShowIndex]}</div>
  );
}

export default AddPlaylistContainer;

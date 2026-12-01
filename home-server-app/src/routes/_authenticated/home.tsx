import { createFileRoute } from '@tanstack/react-router';
import notify from '../../common/toast-notify';
import Header from '../../components/Header/Header';
import { HeaderHelper } from '../../common/header.helper';
import MagnifyingGlass from '../../assets/magnifyingglass.svg';
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type KeyboardEvent
} from 'react';
import { useInfiniteQuery, useQueryClient } from '@tanstack/react-query';
import { Fetch } from '../../common/fetch';
import type { SongSearchResDto } from '../../page-types/home.types';
import dismiss from '../../common/toast-dismiss';
import DataDisplayContainer from '../../components/DataDisplayContainer/DataDisplayContainer';
import SmallButton from '../../UI/SmallButton/SmallButton';
import Modal from '../../UI/Modal/Modal';
import UploadContainer from '../../components/UploadContainer/UploadContainer';
import TextWithSubtext from '../../UI/TextWithSubtext/TextWithSubtext';
import AddPlaylistContainer from '../../components/AddPlaylistContainer/AddPlaylistContainer';
import Divider from '../../UI/Divider/Divider';
import type { Me } from '../../common/resolve-auth-state';
import { usePlayer } from '../../contexts/PlayerContext/usePlayer';
import type { SongModel } from '../../models/song.model';
import type { PlaylistItemWithSong } from '../../models/playlistItem.model';

// eslint-disable-next-line react-refresh/only-export-components
function Home() {
  const user = Route.useLoaderData() as Me;

  const { queue, setQueue, setStreamId, playTrackFromList } = usePlayer();

  const queryClient = useQueryClient();

  const headerLinks = HeaderHelper.getHeaderLinks(user.role);

  const [searchInput, setSearchInput] = useState<string>('');
  const [searchEnabled, setSearchEnabled] = useState<boolean>(false);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [componentToShowIndex, setComponentToShowIndex] = useState<number>(0);
  const [formKey, setFormKey] = useState<number>(0);
  const [selectedSongId, setSelectedSongId] = useState<string>('');

  const sentinelRef = useRef(null);

  const components = [
    <UploadContainer key={formKey} setIsModalOpen={handleModalCancelPressed} />,
    <AddPlaylistContainer
      key={formKey}
      songId={selectedSongId}
      setIsModalOpen={handleModalCancelPressed}
    />
  ];

  const {
    isLoading,
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isError,
    error
  } = useInfiniteQuery({
    queryKey: ['songs'],
    queryFn: async ({ pageParam = 1 }) => {
      return await Fetch.get<SongSearchResDto>(
        `song?queryString=${searchInput}&page=${pageParam}&limit=10`,
        true
      );
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.meta.page < lastPage.meta.totalPages
        ? lastPage.meta.page + 1
        : undefined,
    staleTime: Infinity,
    refetchOnMount: 'always',
    refetchOnWindowFocus: false,
    select: (data) => ({
      pages: data.pages.map((page, idx) => ({
        ...page,
        data: page.data.map((datum) => ({ ...datum, page: idx }))
      }))
    }),
    enabled: searchEnabled,
    gcTime: 0
  });

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    });

    if (sentinelRef.current) observer.observe(sentinelRef.current);

    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const songs = data?.pages.flatMap((page) => page.data) ?? [];

  useEffect(() => {
    if (isError && error) {
      notify(error.message);
    }

    return () => dismiss();
  }, [isError, error]);

  useEffect(() => {
    setStreamId(user.streamId);
  }, [setStreamId, user.streamId]);

  function handleInputChange(event: ChangeEvent<HTMLInputElement>): void {
    setSearchInput(event.currentTarget.value);
  }

  function handleInputEnter(event: KeyboardEvent<HTMLInputElement>): void {
    if (event.key === 'Enter') {
      if (searchInput) {
        if (searchEnabled) {
          queryClient.resetQueries({ queryKey: ['songs'] });
        } else {
          setSearchEnabled(true);
        }
      }
    }
  }

  function handleSearchClick(): void {
    if (searchEnabled) {
      queryClient.resetQueries({ queryKey: ['songs'] });
    } else {
      setSearchEnabled(true);
    }
  }

  function handleUploadPressed(): void {
    setComponentToShowIndex(0);
    setIsModalOpen(true);
  }

  function handleAddToPlaylistClick(songId: string): void {
    setComponentToShowIndex(1);
    setIsModalOpen(true);
    setSelectedSongId(songId);
  }

  function handleModalCancelPressed(): void {
    setFormKey((key) => key + 1);
    setIsModalOpen(false);
  }

  function handleModalEscapePressed(
    event: KeyboardEvent<HTMLDialogElement>
  ): void {
    if (event.key === 'Escape') {
      setFormKey((key) => key + 1);
      setIsModalOpen(false);
    }
  }

  function handlePlayClicked(song: SongModel): void {
    const trackId = song.id;
    const list = [song];

    playTrackFromList(trackId, list);
  }

  function handleAddToCurrentListClicked(song: SongModel): void {
    const queueToBeUpdated = [...queue, song] as
      | SongModel[]
      | PlaylistItemWithSong[];

    setQueue(queueToBeUpdated);
  }

  return (
    <>
      {isModalOpen && (
        <Modal
          isOpen={isModalOpen}
          onClose={handleModalCancelPressed}
          onKeyDown={() => handleModalEscapePressed}
        >
          {components[componentToShowIndex]}
        </Modal>
      )}
      <Header links={headerLinks} />
      <div className="flex flex-col justify-center items-center gap-30">
        <div className="flex items-center gap-6">
          <input
            type="text"
            required
            className="block w-200 rounded-md bg-gray-300 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-[2rem]"
            placeholder="Search songs by artist, song title, or album."
            onChange={handleInputChange}
            onKeyDown={handleInputEnter}
          />
          <img
            className="w-12 h-12"
            src={MagnifyingGlass}
            onClick={handleSearchClick}
          />
          <SmallButton
            buttonText="Upload music files"
            buttonType="button"
            disabled={false}
            onClick={handleUploadPressed}
          />
        </div>
        <DataDisplayContainer>
          {isLoading ? (
            <p className="text-[1.5rem] text-white">Loading...</p>
          ) : (
            songs.map((song) => {
              return (
                <div key={song.id}>
                  <div className="flex justify-between items-center mb-10">
                    <TextWithSubtext
                      text={`${song.artist} - ${song.title}`}
                      subtext={song.album}
                    />
                    <div className="flex gap-5">
                      <SmallButton
                        buttonText="Play"
                        buttonType="button"
                        disabled={false}
                        onClick={() => handlePlayClicked(song)}
                      />
                      <SmallButton
                        buttonText="Add to queue"
                        buttonType="button"
                        disabled={queue.length === 0 ? true : false}
                        onClick={() => handleAddToCurrentListClicked(song)}
                      />
                      <SmallButton
                        buttonText="Add to playlist"
                        buttonType="button"
                        disabled={false}
                        onClick={() => handleAddToPlaylistClick(song.id)}
                      />
                    </div>
                  </div>
                  <Divider />
                </div>
              );
            })
          )}
          <div ref={sentinelRef} className="h-px" />
          {isFetchingNextPage && (
            <p className="text-[1.5rem] text-white">Loading more...</p>
          )}
        </DataDisplayContainer>
      </div>
    </>
  );
}

export const Route = createFileRoute('/_authenticated/home')({
  // beforeLoad: ({ context }) => {
  //   if (!context.auth.token) {
  //     if (!context.auth.loggedOut) {
  //       notify('Please log in.');
  //     }

  //     throw redirect({
  //       to: '/login'
  //     });
  //   }
  // },
  loader: ({ context }) => {
    const user = context.auth.user;

    return user;
  },
  component: Home
});

import { createFileRoute, redirect } from '@tanstack/react-router';
import notify from '../../../common/toast-notify';
import { useInfiniteQuery } from '@tanstack/react-query';
import { Fetch } from '../../../common/fetch';
import type { PlaylistFindManyResDto } from '../../../page-types/playlists.types';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import dismiss from '../../../common/toast-dismiss';
import DataDisplayContainer from '../../../components/DataDisplayContainer/DataDisplayContainer';
import Header from '../../../components/Header/Header';
import { PLAYLISTS_HEADER_LINKS } from '../../../page-props/playlists.props';
import LinkWithSubtext from '../../../UI/LinkWithSubtext/LinkWithSubtext';
import Divider from '../../../UI/Divider/Divider';
import SmallButton from '../../../UI/SmallButton/SmallButton';
import Modal from '../../../UI/Modal/Modal';
import AddNewPlaylistFromPage from '../../../components/AddNewPlaylistFromPage/AddNewPlaylistFromPage';

// eslint-disable-next-line react-refresh/only-export-components
function Playlists() {
  const sentinelRef = useRef(null);

  const {
    isLoading,
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isError,
    error,
    refetch
  } = useInfiniteQuery({
    queryKey: ['playlists'],
    queryFn: async ({ pageParam = 1 }) => {
      return await Fetch.get<PlaylistFindManyResDto>(
        `playlist?page=${pageParam}&limit=10`,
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
    })
  });

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [formKey, setFormKey] = useState<number>(0);

  function handleAddNewPlaylistClick(): void {
    setIsModalOpen(true);
  }

  function handleModalCancelPressed(): void {
    setFormKey((key) => key + 1);
    setIsModalOpen(false);
    refetch();
  }

  function handleModalEscapePressed(
    event: KeyboardEvent<HTMLDialogElement>
  ): void {
    if (event.key === 'Escape') {
      setFormKey((key) => key + 1);
      setIsModalOpen(false);
    }
  }

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    });

    if (sentinelRef.current) observer.observe(sentinelRef.current);

    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  const playlists = data?.pages.flatMap((page) => page.data) ?? [];

  useEffect(() => {
    if (isError && error) {
      notify(error.message);
    }

    return () => dismiss();
  }, [isError, error]);

  return (
    <>
      {isModalOpen && (
        <Modal
          isOpen={isModalOpen}
          onClose={handleModalCancelPressed}
          onKeyDown={() => handleModalEscapePressed}
        >
          <AddNewPlaylistFromPage
            key={formKey}
            setIsModalOpen={handleModalCancelPressed}
          />
        </Modal>
      )}
      <div className="flex flex-col justify-center items-center gap-30">
        <Header links={PLAYLISTS_HEADER_LINKS} />
        <DataDisplayContainer>
          {isLoading ? (
            <p className="text-[1.5rem] text-white">Loading...</p>
          ) : playlists.length > 0 ? (
            playlists.map((playlist) => {
              return (
                <div key={playlist.id}>
                  <div className="mb-10">
                    <LinkWithSubtext
                      linkText={playlist.title}
                      linkProps={{
                        to: '/playlists/$playlistId',
                        params: { playlistId: playlist.id }
                      }}
                      subtext={playlist.description && playlist.description}
                    />
                  </div>
                  <Divider />
                </div>
              );
            })
          ) : (
            <div className="flex flex-col justify-center items-center gap-10">
              <p className="text-[1.5rem] text-white">You have no playlist.</p>
              <SmallButton
                buttonText="Add new playlist"
                buttonType="button"
                disabled={false}
                onClick={handleAddNewPlaylistClick}
              />
            </div>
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

export const Route = createFileRoute('/_authenticated/playlists/')({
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
  component: Playlists
});

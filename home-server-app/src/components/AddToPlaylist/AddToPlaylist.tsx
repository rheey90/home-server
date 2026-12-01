import { useInfiniteQuery, useMutation } from '@tanstack/react-query';
import { useRef, useEffect, useState } from 'react';
import { Fetch } from '../../common/fetch';
import type { PlaylistFindManyResDto } from '../../page-types/playlists.types';
import SmallButton from '../../UI/SmallButton/SmallButton';
import type { AddToPlaylistProps } from './AddToPlaylist.interface';
import TextWithSubtext from '../../UI/TextWithSubtext/TextWithSubtext';
import type {
  PlaylistItemFindPlaylistItemCountResDto,
  PlaylistItemUpsertReqDto,
  PlaylistItemUpsertResDto
} from '../../page-types/playlist.types';
import type { BackendError } from '../../interfaces/error.interface';
import ErrorDisplayForModal from '../ErrorDisplayForModal/ErrorDisplayForModal';
import Divider from '../../UI/Divider/Divider';

function AddToPlaylist({
  songId,
  setIsModalOpen,
  setComponentToShowIndex
}: AddToPlaylistProps) {
  const [addSuccess, setAddSuccess] = useState<boolean>(false);
  const [currentlyAddingPlaylistId, setCurrentlyAddingPlaylistId] =
    useState<string>('');
  const [isCountError, setIsCountError] = useState<boolean>(false);
  const [countErrorMessage, setCountErrorMessage] = useState<string>('');

  const sentinelRef = useRef(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const {
    isLoading,
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isError,
    error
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

  const {
    mutate,
    error: mutationError,
    isPending,
    isSuccess
  } = useMutation({
    mutationFn: (body: PlaylistItemUpsertReqDto) =>
      Fetch.post<PlaylistItemUpsertReqDto, PlaylistItemUpsertResDto>(
        'playlist-item',
        true,
        body
      ),
    onSuccess: () => {
      setAddSuccess(true);

      if (timeoutRef.current) clearTimeout(timeoutRef.current);

      timeoutRef.current = setTimeout(() => {
        setAddSuccess(false);
        setCurrentlyAddingPlaylistId('');
      }, 2000);
    }
  });

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    });

    if (sentinelRef.current) observer.observe(sentinelRef.current);

    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const playlists = data?.pages.flatMap((page) => page.data) ?? [];

  if (isError && error) {
    const errorMessage = error.message;

    return (
      <ErrorDisplayForModal
        width="w-300"
        height="min-h-300"
        errorMessage={errorMessage}
        setIsModalOpen={setIsModalOpen}
      />
    );
  }

  if (mutationError) {
    const mutationErrorMessage = mutationError.message;

    return (
      <ErrorDisplayForModal
        width="w-300"
        height="min-h-300"
        errorMessage={mutationErrorMessage}
        setIsModalOpen={setIsModalOpen}
      />
    );
  }

  if (isCountError) {
    return (
      <ErrorDisplayForModal
        width="w-300"
        height="min-h-300"
        errorMessage={countErrorMessage}
        setIsModalOpen={setIsModalOpen}
      />
    );
  }

  function setButtonText(playlistId: string): string {
    if (playlistId === currentlyAddingPlaylistId) {
      if (isPending) {
        return 'Adding';
      }

      if (isSuccess && addSuccess) {
        return 'Added';
      }
    }

    return 'Add';
  }

  function handleAddNewPlaylistClick(): void {
    setComponentToShowIndex(1);
  }

  async function handleAddClick(
    playlistId: string,
    songId: string
  ): Promise<void> {
    try {
      const findWhereForCount = {
        criteria: 'playlistId',
        matchCondition: '=',
        criteriaValue: playlistId
      };
      const stringified = JSON.stringify(findWhereForCount);

      const data = await Fetch.get<PlaylistItemFindPlaylistItemCountResDto>(
        `playlist-item/count?findWhere=${stringified}`,
        true
      );

      const position = data.data.count + 1;

      const body: PlaylistItemUpsertReqDto = {
        dtos: [
          {
            playlistId,
            songId,
            position
          }
        ]
      };
      setCurrentlyAddingPlaylistId(playlistId);
      mutate(body);
    } catch (error: unknown) {
      const err = error as BackendError | Error;

      const countErrorMessage = err.message;

      setIsCountError(true);
      setCountErrorMessage(countErrorMessage);
    }
  }

  return (
    <>
      <div className="flex justify-end items-center gap-8 h-30 mr-5 mb-10">
        <div></div>
        <div></div>
        <SmallButton
          buttonText="Add new playlist"
          buttonType="button"
          disabled={false}
          onClick={handleAddNewPlaylistClick}
        />
      </div>
      <div className="flex flex-col justify-between gap-10 min-h-270">
        <div className="flex flex-col gap-10">
          {isLoading ? (
            <p className="text-[1.5rem] text-white">Loading...</p>
          ) : (
            playlists.map((playlist) => {
              return (
                <div key={playlist.id}>
                  <div className="flex justify-between items-center px-10">
                    <TextWithSubtext
                      text={playlist.title}
                      subtext={playlist.description && playlist.description}
                    />
                    <SmallButton
                      buttonText={setButtonText(playlist.id)}
                      buttonType="button"
                      disabled={false}
                      onClick={() => handleAddClick(playlist.id, songId)}
                    />
                  </div>
                  <Divider />
                </div>
              );
            })
          )}
        </div>
        <div className="flex justify-center mb-10">
          <SmallButton
            buttonText="Close"
            buttonType="button"
            disabled={false}
            onClick={setIsModalOpen}
          />
        </div>
      </div>
    </>
  );
}

export default AddToPlaylist;

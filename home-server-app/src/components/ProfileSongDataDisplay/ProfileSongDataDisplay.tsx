import {
  useInfiniteQuery,
  useMutation,
  useQueryClient
} from '@tanstack/react-query';
import { useEffect, useRef } from 'react';
import { Fetch } from '../../common/fetch';
import {
  type SongDeleteResDto,
  type SongDeleteMutationDto,
  type SongFindManyForProfileResDto
} from '../../page-types/profile.types';
import notify from '../../common/toast-notify';
import dismiss from '../../common/toast-dismiss';
import DataDisplayContainer from '../DataDisplayContainer/DataDisplayContainer';
import SmallButton from '../../UI/SmallButton/SmallButton';

function ProfileSongDataDisplay() {
  const queryClient = useQueryClient();

  const sentinelRef = useRef(null);

  const {
    isLoading,
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isError,
    error
  } = useInfiniteQuery({
    queryKey: ['profile-songs'],
    queryFn: async ({ pageParam = 1 }) => {
      return await Fetch.get<SongFindManyForProfileResDto>(
        `song/profile?page=${pageParam}&limit=10`,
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

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    });

    if (sentinelRef.current) observer.observe(sentinelRef.current);

    return () => observer.disconnect();
  });

  const songs = data?.pages.flatMap((page) => page.data) ?? [];

  useEffect(() => {
    if (isError && error) {
      notify(error.message);
    }

    return () => dismiss();
  }, [isError, error]);

  const mutation = useMutation({
    mutationFn: async (dto: SongDeleteMutationDto) => {
      const { id, page } = dto;

      const deletedData = await Fetch.delete<SongDeleteResDto>(
        `song/${id}`,
        true
      );

      const { message, data } = deletedData;

      const dataWithPage = {
        ...data,
        page
      };

      return {
        message,
        data: dataWithPage
      };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile-songs'] });
    },
    onError: (error) => {
      notify(error.message ? error.message : 'Unknown error.');
    }
  });

  function handleDeletePressed(dto: SongDeleteMutationDto): void {
    mutation.mutate(dto);
  }

  return (
    <DataDisplayContainer>
      {isLoading ? (
        <p className="text-[1.5rem] text-white">Loading...</p>
      ) : (
        songs.map((song) => {
          return (
            <div key={song.id} className="flex justify-between items-center">
              <div className="flex flex-col gap-3">
                <p className="text-[1.5rem] text-white">{`${song.artist} - ${song.title}`}</p>
                <p className="text-[1.2rem] text-white italic">{song.album}</p>
              </div>
              <SmallButton
                buttonText="Delete"
                buttonType="button"
                disabled={false}
                onClick={() =>
                  handleDeletePressed({ id: song.id, page: song.page })
                }
              />
            </div>
          );
        })
      )}
      <div ref={sentinelRef} className="h-px" />
      {isFetchingNextPage && (
        <p className="text-[1.5rem] text-white">Loading more...</p>
      )}
    </DataDisplayContainer>
  );
}

export default ProfileSongDataDisplay;

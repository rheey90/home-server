import {
  useInfiniteQuery,
  useMutation,
  useQueryClient
} from '@tanstack/react-query';
import { Fetch } from '../../common/fetch';
import type {
  AdminDeleteUserMutationDto,
  AdminDeleteUserResDto,
  AdminFindManyUsersResDto
} from '../../page-types/admin.types';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import notify from '../../common/toast-notify';
import dismiss from '../../common/toast-dismiss';
import DataDisplayContainer from '../DataDisplayContainer/DataDisplayContainer';
import SmallButton from '../../UI/SmallButton/SmallButton';
import Modal from '../../UI/Modal/Modal';
import AdminUserEditForm from '../AdminUserEditForm/AdminUserEditForm';
import Divider from '../../UI/Divider/Divider';

function AdminUserDataDisplay() {
  const queryClient = useQueryClient();

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [formKey, setFormKey] = useState<number>(0);
  const [selectedUserIndex, setSelectedUserIndex] = useState<number | null>(0);

  const sentinelRef = useRef(null);

  const {
    isLoading,
    isSuccess,
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isError,
    error
  } = useInfiniteQuery({
    queryKey: ['users'],
    queryFn: async ({ pageParam = 1 }) => {
      return await Fetch.get<AdminFindManyUsersResDto>(
        `admin/user?page=${pageParam}&limit=10`,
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
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const users = data?.pages.flatMap((page) => page.data) ?? [];
  const message = data?.pages[data.pages.length - 1].message ?? '';

  useEffect(() => {
    if (isError && error) {
      notify(error.message);
    }

    return () => dismiss();
  }, [isSuccess, data, isError, error, message]);

  const mutation = useMutation({
    mutationFn: async (dto: AdminDeleteUserMutationDto) => {
      const { id, page } = dto;

      const deletedData = await Fetch.delete<AdminDeleteUserResDto>(
        `admin/user/${id}`,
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
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
    onError: (error) => {
      notify(error.message ? error.message : 'Unknown error.');
    }
  });

  function handleEditPressed(idx: number): void {
    setIsModalOpen(true);
    setSelectedUserIndex(idx);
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
      handleModalCancelPressed();
    }
  }

  function handleDeletePressed(dto: AdminDeleteUserMutationDto): void {
    mutation.mutate(dto);
  }

  return (
    <DataDisplayContainer>
      {isModalOpen && (
        <Modal
          isOpen={isModalOpen}
          onClose={handleModalCancelPressed}
          onKeyDown={() => handleModalEscapePressed}
        >
          <AdminUserEditForm
            key={formKey}
            id={users[selectedUserIndex!].id}
            isActive={users[selectedUserIndex!].isActive}
            role={users[selectedUserIndex!].role}
            page={users[selectedUserIndex!].page}
            onClose={handleModalCancelPressed}
          />
          '
        </Modal>
      )}
      {isLoading ? (
        <p className="text-[1.5rem] text-white">Loading...</p>
      ) : (
        users.map((user, idx) => {
          return (
            <div key={user.id}>
              <div className="flex justify-between items-center">
                <p className="text-[1.5rem] text-white">{user.username}</p>
                <div className="flex gap-6">
                  <SmallButton
                    buttonText="Edit"
                    buttonType="button"
                    disabled={false}
                    onClick={() => handleEditPressed(idx)}
                  />
                  <SmallButton
                    buttonText="Delete"
                    buttonType="button"
                    disabled={false}
                    onClick={() =>
                      handleDeletePressed({ id: user.id, page: user.page })
                    }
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
  );
}

export default AdminUserDataDisplay;

import { useForm } from '@tanstack/react-form';
import type {
  AdminUserEditFormProps,
  RoleOption
} from './AdminUserEditForm.interface';
import {
  adminUserEditDefaultValues,
  adminUserEditSchema
} from '../../schemas/admin-user-edit.schema';
import SmallButton from '../../UI/SmallButton/SmallButton';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import type {
  AdminFindManyUsersResDto,
  AdminUpdateUserReqDto,
  AdminUpdateUserResDto
} from '../../page-types/admin.types';
import { Fetch } from '../../common/fetch';
import notify from '../../common/toast-notify';
import type { PaginationQueryData } from '../../interfaces/pagination.interface';

function AdminUserEditForm({
  id,
  isActive,
  role,
  page,
  onClose
}: AdminUserEditFormProps) {
  const queryClient = useQueryClient();

  const roles: RoleOption[] = [
    { id: 1, role: 'Admin', value: 'ADMIN' },
    { id: 2, role: 'User', value: 'USER' }
  ];

  const mutation = useMutation({
    mutationFn: (body: AdminUpdateUserReqDto) =>
      Fetch.patch<AdminUpdateUserReqDto, AdminUpdateUserResDto>(
        `admin/user/${id}`,
        true,
        body
      ),
    onSuccess: (updatedData: AdminUpdateUserResDto) => {
      queryClient.setQueryData(
        ['users'],
        (oldData: PaginationQueryData<AdminFindManyUsersResDto>) => {
          const { pages, pageParams } = oldData;

          const updatedUser = updatedData.data;

          const { data } = pages[page];

          const mappedData = data.map((datum) => {
            const { page } = datum;

            if (datum.id === updatedUser.id) {
              return {
                ...updatedUser,
                page
              };
            } else {
              return datum;
            }
          });

          pages[page].data = mappedData;

          return {
            pages,
            pageParams
          };
        }
      );

      setTimeout(() => {
        onClose();
      }, 1000);
    },
    onError: (error) => {
      notify(error.message ? error.message : 'Unknown error.');
    }
  });

  const form = useForm({
    defaultValues: adminUserEditDefaultValues(isActive),
    validators: {
      onBlur: adminUserEditSchema
    },
    onSubmit: ({ value }) => {
      const dto = {
        isActive: value.isActive,
        role: value.role
      };

      mutation.mutate(dto);
    }
  });

  return (
    <form
      className="flex flex-col justify-center gap-20"
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
    >
      <div className="flex justify-between items-center gap-20">
        <form.Field
          name="isActive"
          children={(field) => (
            <>
              <label
                htmlFor="isActive"
                className="block text-[2rem] font-medium text-gray-100"
              >
                Active
              </label>
              <input
                className="w-6 h-6"
                type="checkbox"
                checked={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.checked)}
              />
              {!field.state.meta.isValid && (
                <em role="alert" className="text-red-500">
                  {field.state.meta.errors.map((el, idx) => (
                    <p key={idx}>{el?.message}</p>
                  ))}
                </em>
              )}
            </>
          )}
        />
      </div>
      <div className="flex justify-between gap-20">
        <form.Field
          name="role"
          children={(field) => (
            <>
              <label
                htmlFor="role"
                className="block text-[2rem] font-medium text-gray-100"
              >
                Current role: {role}
              </label>
              <select
                className="text-[2rem] text-gray-100"
                id="role"
                name="role"
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
              >
                {roles.map((role) => (
                  <option key={role.id} value={role.value}>
                    {role.role}
                  </option>
                ))}
              </select>
              {!field.state.meta.isValid && (
                <em role="alert" className="text-red-500">
                  {field.state.meta.errors.map((el, idx) => (
                    <p key={idx}>{el?.message}</p>
                  ))}
                </em>
              )}
            </>
          )}
        />
      </div>
      <div className="flex justify-center gap-10">
        <form.Subscribe
          selector={(state) => [state.canSubmit, state.isSubmitting]}
          children={([canSubmit, isPristine, isSubmitting]) => (
            <SmallButton
              buttonText={isSubmitting ? 'Updating...' : 'Update'}
              buttonType="submit"
              disabled={!canSubmit || !isPristine ? false : true}
            />
          )}
        />
        <SmallButton
          buttonText="Cancel"
          buttonType="button"
          disabled={false}
          onClick={onClose}
        />
      </div>
    </form>
  );
}

export default AdminUserEditForm;

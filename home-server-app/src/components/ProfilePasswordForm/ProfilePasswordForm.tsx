import { useMutation } from '@tanstack/react-query';
import type { UserChangePasswordReqDto } from '../../page-types/profile.types';
import { Fetch } from '../../common/fetch';
import type { BaseResDto } from '../../page-types/common.types';
import notify from '../../common/toast-notify';
import { useForm } from '@tanstack/react-form';
import {
  profilePasswordDefaultValues,
  profilePasswordSchema
} from '../../schemas/profile-password-form';
import Eye from '../../assets/eye.svg';
import EyeSlash from '../../assets/eye.slash.svg';
import { useState } from 'react';
import LargeButton from '../../UI/LargeButton/LargeButton';

function ProfilePasswordForm() {
  const [showCurrentPassword, setShowCurrentPassword] =
    useState<boolean>(false);
  const [showNewPassword, setShowNewPassword] = useState<boolean>(false);
  const [showConfirmNewPassword, setShowConfirmNewPassword] =
    useState<boolean>(false);

  const inputTypeCurrent = showCurrentPassword ? 'text' : 'password';
  const eyeCurrent = showCurrentPassword ? EyeSlash : Eye;
  const inputTypeNew = showNewPassword ? 'text' : 'password';
  const eyeNew = showNewPassword ? EyeSlash : Eye;
  const inputTypeConfirm = showConfirmNewPassword ? 'text' : 'password';
  const eyeConfirm = showConfirmNewPassword ? EyeSlash : Eye;

  function handleEyeClickCurrent(): void {
    setShowCurrentPassword(!showCurrentPassword);
  }

  function handleEyeClickNew(): void {
    setShowNewPassword(!showNewPassword);
  }

  function handleEyeClickConfirm(): void {
    setShowConfirmNewPassword(!showConfirmNewPassword);
  }

  const mutation = useMutation({
    mutationFn: (body: UserChangePasswordReqDto) =>
      Fetch.patch<UserChangePasswordReqDto, BaseResDto>(
        'user/change-password',
        true,
        body
      ),
    onSuccess: (data: BaseResDto) => {
      notify(`${data.message}`);
    },
    onError: (error) => {
      notify(error.message ? error.message : 'Unknown error.');
    }
  });

  const form = useForm({
    defaultValues: profilePasswordDefaultValues,
    validators: {
      onChange: profilePasswordSchema
    },
    onSubmit: ({ value }) => {
      const dto = {
        currentPassword: value.currentPassword,
        newPassword: value.newPassword
      };

      mutation.mutate(dto);
    }
  });

  return (
    <div className="sm:mx-auto sm:w-full sm:max-w-sm">
      <form
        className="flex flex-col justify-center gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
      >
        <div>
          <form.Field
            name="currentPassword"
            children={(field) => (
              <>
                <label
                  htmlFor="currentPassword"
                  className="block text-[2rem] font-medium text-gray-100 mb-2"
                >
                  Current password
                </label>
                <div className="flex mb-10">
                  <input
                    id="currentPassword"
                    name="currentPassword"
                    type={inputTypeCurrent}
                    required
                    className="block w-full rounded-md bg-gray-300 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-[2rem]"
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                  <span
                    className="flex justify-around items-center"
                    onClick={handleEyeClickCurrent}
                  >
                    <img className="w-8 h-8 absolute mr-10" src={eyeCurrent} />
                  </span>
                </div>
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
        <div>
          <form.Field
            name="newPassword"
            children={(field) => (
              <>
                <label
                  htmlFor="newPassword"
                  className="block text-[2rem] font-medium text-gray-100 mb-2"
                >
                  New password
                </label>
                <div className="flex mb-10">
                  <input
                    id="newPassword"
                    name="newPassword"
                    type={inputTypeNew}
                    required
                    className="block w-full rounded-md bg-gray-300 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-[2rem]"
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                  <span
                    className="flex justify-around items-center"
                    onClick={handleEyeClickNew}
                  >
                    <img className="w-8 h-8 absolute mr-10" src={eyeNew} />
                  </span>
                </div>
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
        <div>
          <form.Field
            name="confirmNewPassword"
            children={(field) => (
              <>
                <label
                  htmlFor="confirmNewPassword"
                  className="block text-[2rem] font-medium text-gray-100 mb-2"
                >
                  Confirm new password
                </label>
                <div className="flex mb-10">
                  <input
                    id="confirmNewPassword"
                    name="confirmNewPassword"
                    type={inputTypeConfirm}
                    required
                    className="block w-full rounded-md bg-gray-300 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-[2rem]"
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                  <span
                    className="flex justify-around items-center"
                    onClick={handleEyeClickConfirm}
                  >
                    <img className="w-8 h-8 absolute mr-10" src={eyeConfirm} />
                  </span>
                </div>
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
        <form.Subscribe
          selector={(state) => [state.canSubmit, state.isSubmitting]}
          children={([canSubmit, isPristine, isSubmitting]) => (
            <LargeButton
              buttonText={isSubmitting ? 'Changing...' : 'Change password'}
              buttonType="submit"
              disabled={!canSubmit || !isPristine ? false : true}
            />
          )}
        />
      </form>
    </div>
  );
}

export default ProfilePasswordForm;

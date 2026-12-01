import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useState } from 'react';
import Eye from '../assets/eye.svg';
import EyeSlash from '../assets/eye.slash.svg';
import { useForm } from '@tanstack/react-form';
import { signUpDefaultValues, signUpSchema } from '../schemas/sign-up.schema';
import { useMutation } from '@tanstack/react-query';
import type {
  UserCreateReqDto,
  UserCreateResDto
} from '../page-types/sign-up.types';
import { Fetch } from '../common/fetch';
import notify from '../common/toast-notify';
import LargeButton from '../UI/LargeButton/LargeButton';

// eslint-disable-next-line react-refresh/only-export-components
function SignUp() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState<boolean>(false);

  const inputType = showPassword ? 'text' : 'password';
  const eye = showPassword ? EyeSlash : Eye;
  const inputTypeConfirm = showConfirmPassword ? 'text' : 'password';
  const eyeConfirm = showConfirmPassword ? EyeSlash : Eye;

  function handleEyeClick(): void {
    setShowPassword(!showPassword);
  }

  function handleEyeClickConfirm(): void {
    setShowConfirmPassword(!showConfirmPassword);
  }

  const mutation = useMutation({
    mutationFn: (body: UserCreateReqDto) =>
      Fetch.post<UserCreateReqDto, UserCreateResDto>('user', false, body),
    onSuccess: (data: UserCreateResDto) => {
      notify(`${data.message} Redirecting to login page.`);

      setTimeout(() => {
        navigate({ to: '/' });
      }, 2000);
    },
    onError: (error) => {
      notify(error.message ? error.message : 'Unknown error.');
    }
  });

  const form = useForm({
    defaultValues: signUpDefaultValues,
    validators: {
      onChange: signUpSchema
    },
    onSubmit: ({ value }) => {
      const dto = {
        username: value.username,
        password: value.password
      };

      mutation.mutate(dto);
    }
  });

  return (
    <div className="flex flex-col h-screen justify-center px-6 py-12 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <h2 className="mb-10 text-center text-[4rem] font-bold tracking-tight text-white">
          Sign up
        </h2>
      </div>
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <form
          className="space-y-6 mb-10"
          onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit();
          }}
        >
          <div>
            <form.Field
              name="username"
              children={(field) => (
                <>
                  <label
                    htmlFor="username"
                    className="block text-[2rem] font-medium text-gray-100 mb-2"
                  >
                    Username
                  </label>
                  <input
                    id="username"
                    name="username"
                    type="text"
                    required
                    className="block w-full rounded-md bg-gray-300 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-[2rem]"
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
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
          <div>
            <form.Field
              name="password"
              children={(field) => (
                <>
                  <label
                    htmlFor="password"
                    className="block text-[2rem] font-medium text-gray-100 mb-2"
                  >
                    Password
                  </label>
                  <div className="flex mb-10">
                    <input
                      id="password"
                      name="password"
                      type={inputType}
                      className="block w-full rounded-md bg-gray-300 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-[2rem]"
                      value={field.state.value}
                      onChange={(e) => field.handleChange(e.target.value)}
                    />
                    <span
                      className="flex justify-around items-center"
                      onClick={handleEyeClick}
                    >
                      <img className="w-8 h-8 absolute mr-10" src={eye} />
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
              name="confirmPassword"
              children={(field) => (
                <>
                  <label
                    htmlFor="confirmPassword"
                    className="block text-[2rem] font-medium text-gray-100 mb-2"
                  >
                    Confirm password
                  </label>
                  <div className="flex mb-10">
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={inputTypeConfirm}
                      className="block w-full rounded-md bg-gray-300 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-[2rem]"
                      value={field.state.value}
                      onChange={(e) => field.handleChange(e.target.value)}
                    />
                    <span
                      className="flex justify-around items-center"
                      onClick={handleEyeClickConfirm}
                    >
                      <img
                        className="w-8 h-8 absolute mr-10"
                        src={eyeConfirm}
                      />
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
                buttonText={isSubmitting ? 'Signing up...' : 'Sign up'}
                buttonType="submit"
                disabled={!canSubmit || !isPristine ? false : true}
              />
            )}
          />
        </form>
      </div>
    </div>
  );
}

export const Route = createFileRoute('/sign-up')({
  component: SignUp
});

import {
  createFileRoute,
  useNavigate,
  useRouter
} from '@tanstack/react-router';
import { useState } from 'react';
import { useForm } from '@tanstack/react-form';
import Eye from '../assets/eye.svg';
import EyeSlash from '../assets/eye.slash.svg';
import { useMutation } from '@tanstack/react-query';
import {
  type AuthLoginResDto,
  type AuthLoginReqDto
} from '../page-types/login.types';
import { Fetch } from '../common/fetch';
import notify from '../common/toast-notify';
import { indexDefaultValues } from '../schemas/index.schema';
import LargeButton from '../UI/LargeButton/LargeButton';
import { useAuth } from '../contexts/AuthContext/useAuth';

// eslint-disable-next-line react-refresh/only-export-components
function Login() {
  const { login } = useAuth();
  const router = useRouter();

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState<boolean>(false);

  const inputType = showPassword ? 'text' : 'password';
  const eye = showPassword ? EyeSlash : Eye;

  function handleEyeClick(): void {
    setShowPassword(!showPassword);
  }

  function handleSignUpClick(): void {
    navigate({ to: '/sign-up' });
  }

  const mutation = useMutation({
    mutationFn: (body: AuthLoginReqDto) =>
      Fetch.post<AuthLoginReqDto, AuthLoginResDto>('auth/login', false, body),
    onSuccess: (data: AuthLoginResDto) => {
      const token = data.access_token;

      login(token);

      notify(data.message);

      router.invalidate();

      setTimeout(() => {
        navigate({ to: '/home' });
      }, 2000);
    },
    onError: (error) => {
      notify(error.message ? error.message : 'Unknown error.');
    }
  });

  const form = useForm({
    defaultValues: indexDefaultValues,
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
          Sign in
        </h2>
      </div>
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <form
          className="space-y-6 mb-10"
          onSubmit={(e) => {
            e.preventDefault();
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
                </>
              )}
            />
            <div>
              <LargeButton
                buttonText="Sign in"
                buttonType="submit"
                disabled={false}
                onClick={form.handleSubmit}
              />
            </div>
          </div>
        </form>
        <div>
          <p className="text-center text-[1.05rem] text-gray-400">
            Don't have an account?{' '}
            <a
              href="#"
              className="font-semibold text-indigo-400 hover:text-blue-300"
              onClick={handleSignUpClick}
            >
              Click here to sign up.
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export const Route = createFileRoute('/login')({
  component: Login
});

import z from 'zod';

export const signUpSchema = z
  .object({
    username: z.string({ error: 'Username must be string.' }),
    password: z
      .string()
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/,
        {
          error:
            'Password must be at least 6 characters long, and must contain at least 1 lower case, upper case, number, and special character.'
        }
      ),
    confirmPassword: z.string()
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: 'Password does not match the above.',
    path: ['confirmPassword']
  });

export const signUpDefaultValues = {
  username: '',
  password: '',
  confirmPassword: ''
};

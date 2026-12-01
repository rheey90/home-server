import z from 'zod';

export const profilePasswordSchema = z
  .object({
    currentPassword: z.string(),
    newPassword: z
      .string()
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/,
        {
          error:
            'Password must be at least 6 characters long, and must contain at least 1 lower case, upper case, number, and special character.'
        }
      ),
    confirmNewPassword: z.string()
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    error: 'Password does not match the above.',
    path: ['confirmNewPassword']
  });

export const profilePasswordDefaultValues = {
  currentPassword: '',
  newPassword: '',
  confirmNewPassword: ''
};

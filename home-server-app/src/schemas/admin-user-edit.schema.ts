import z from 'zod';

export const adminUserEditSchema = z.object({
  isActive: z.boolean({ error: 'Is active must be boolean.' }),
  role: z.enum(['ADMIN', 'USER'], { error: 'Role can only be ADMIN or USER.' })
});

export const adminUserEditDefaultValues = (isActive: boolean) => {
  return { isActive, role: 'USER' };
};

import z from 'zod';

export const uploadSchema = z.object({ files: z.array(z.instanceof(File)) });

export const uploadDefaultValues = {
  files: [] as File[]
};

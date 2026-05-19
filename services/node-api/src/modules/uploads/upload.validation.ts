import { z } from 'zod';

export const generateUploadUrlSchema = z.object({
  fileType: z.string(),

  uploadType: z.enum(['avatar', 'resume']),
});

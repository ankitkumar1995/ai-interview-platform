import { z } from 'zod';

export const createResumeSchema = z.object({
  fileUrl: z.string(),

  originalName: z.string(),

  fileSize: z.number(),

  mimeType: z.string(),
});

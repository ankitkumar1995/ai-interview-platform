import { z } from 'zod';

export const createInterviewSchema = z.object({
  title: z.string().min(3),

  description: z.string().optional(),

  type: z.enum([
    'DSA',
    'SYSTEM_DESIGN',
    'FRONTEND',
    'BACKEND',
    'FULLSTACK',
    'HR',
  ]),

  scheduledAt: z.string().optional(),

  durationMinutes: z.number().optional(),

  participantIds: z.array(z.string()),
});

export const updateInterviewSchema = z.object({
  title: z.string().optional(),

  description: z.string().optional(),

  scheduledAt: z.string().optional(),

  durationMinutes: z.number().optional(),

  status: z
    .enum(['DRAFT', 'SCHEDULED', 'LIVE', 'COMPLETED', 'CANCELLED'])
    .optional(),
});

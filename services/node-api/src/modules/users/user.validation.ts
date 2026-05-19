import { z } from 'zod';

export const updateProfileSchema = z.object({
  firstName: z.string().optional(),
  lastName: z.string().optional(),

  headline: z.string().optional(),
  bio: z.string().optional(),

  country: z.string().optional(),
  city: z.string().optional(),

  githubUrl: z.string().optional(),
  linkedinUrl: z.string().optional(),
  portfolioUrl: z.string().optional(),

  yearsOfExperience: z.number().optional(),
});

export const addSkillSchema = z.object({
  name: z.string().min(1),

  level: z.string().optional(),

  years: z.number().optional(),
});

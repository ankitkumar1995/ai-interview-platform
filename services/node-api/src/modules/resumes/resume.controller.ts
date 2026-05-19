import { Response } from 'express';

import { AuthRequest } from '../auth/auth.middleware';

import * as resumeService from './resume.service';

import { createResumeSchema } from './resume.validation';

export async function createResume(req: AuthRequest, res: Response) {
  try {
    const validatedData = createResumeSchema.parse(req.body);

    const resume = await resumeService.createResume(req.userId!, validatedData);

    return res.status(201).json({
      success: true,
      resume,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,

      message: error instanceof Error ? error.message : 'Failed',
    });
  }
}

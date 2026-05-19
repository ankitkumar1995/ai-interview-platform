import { Response } from 'express';

import { AuthRequest } from '../auth/auth.middleware';

import { createInterviewSchema } from './interview.validation';

import * as interviewService from './interview.service';

export async function createInterview(req: AuthRequest, res: Response) {
  try {
    const validatedData = createInterviewSchema.parse(req.body);

    const interview = await interviewService.createInterview(
      req.userId!,
      validatedData,
    );

    return res.status(201).json({
      success: true,
      interview,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,

      message: error instanceof Error ? error.message : 'Failed',
    });
  }
}

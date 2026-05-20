import { Response } from 'express';

import { AuthRequest } from '../auth/auth.middleware';

import {
  createInterviewSchema,
  updateInterviewSchema,
} from './interview.validation';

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
export async function listInterviews(req: AuthRequest, res: Response) {
  try {
    const interviews = await interviewService.listInterviews(req.userId!);

    return res.json({
      success: true,
      interviews,
    });
  } catch {
    return res.status(500).json({
      success: false,
      message: 'Failed',
    });
  }
}
export async function getInterviewById(req: AuthRequest, res: Response) {
  try {
    const interview = await interviewService.getInterviewById(
      req.userId!,
      req.params.interviewId,
    );

    if (!interview) {
      return res.status(404).json({
        success: false,
        message: 'Interview not found',
      });
    }

    return res.json({
      success: true,
      interview,
    });
  } catch {
    return res.status(500).json({
      success: false,
      message: 'Failed',
    });
  }
}

export async function updateInterview(req: AuthRequest, res: Response) {
  try {
    const validatedData = updateInterviewSchema.parse(req.body);

    const interview = await interviewService.updateInterview(
      req.userId!,
      req.params.interviewId,
      validatedData,
    );

    return res.json({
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

export async function cancelInterview(req: AuthRequest, res: Response) {
  try {
    const interview = await interviewService.cancelInterview(
      req.userId!,
      req.params.interviewId,
      req.body.reason,
    );

    return res.json({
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

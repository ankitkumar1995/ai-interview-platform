import { Response, Request } from 'express';
import { AuthRequest } from '../auth/auth.middleware';
import * as userService from './user.service';
import { updateProfileSchema } from './user.validation';

export async function updateProfile(req: AuthRequest, res: Response) {
  try {
    const validatedData = updateProfileSchema.parse(req.body);

    const user = await userService.updateProfile(req.userId!, validatedData);

    return res.json({
      success: true,
      user,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error instanceof Error ? error.message : 'Update failed',
    });
  }
}

export async function getMyProfile(req: AuthRequest, res: Response) {
  try {
    const user = await userService.getMyProfile(req.userId!);

    return res.json({
      success: true,
      user,
    });
  } catch {
    return res.status(500).json({
      success: false,
      message: 'Failed',
    });
  }
}

import { addSkillSchema } from './user.validation';

export async function addSkill(req: AuthRequest, res: Response) {
  try {
    const validatedData = addSkillSchema.parse(req.body);

    const skill = await userService.addSkill(req.userId!, validatedData);

    return res.status(201).json({
      success: true,
      skill,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error instanceof Error ? error.message : 'Failed',
    });
  }
}

export async function removeSkill(req: AuthRequest, res: Response) {
  try {
    const skillId = Array.isArray(req.params.skillId)
      ? req.params.skillId[0]
      : req.params.skillId;

    await userService.removeSkill(req.userId!, skillId);

    return res.json({
      success: true,
      message: 'Skill removed',
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error instanceof Error ? error.message : 'Failed',
    });
  }
}
export async function getPublicProfile(req: Request, res: Response) {
  try {
    const userId = Array.isArray(req.params.userId)
      ? req.params.userId[0]
      : req.params.userId;

    const user = await userService.getPublicProfile(userId);

    return res.json({
      success: true,
      user,
    });
  } catch {
    return res.status(500).json({
      success: false,
      message: 'Failed',
    });
  }
}

export async function getMySessions(req: AuthRequest, res: Response) {
  try {
    const sessions = await userService.getMySessions(req.userId!);

    return res.json({
      success: true,
      sessions,
    });
  } catch {
    return res.status(500).json({
      success: false,
      message: 'Failed',
    });
  }
}

export async function revokeSession(req: AuthRequest, res: Response) {
  try {
    const sessionId = Array.isArray(req.params.sessionId)
      ? req.params.sessionId[0]
      : req.params.sessionId;
    await userService.revokeSession(req.userId!, sessionId);

    return res.json({
      success: true,
      message: 'Session revoked',
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error instanceof Error ? error.message : 'Failed',
    });
  }
}

export async function updateAvatar(req: AuthRequest, res: Response) {
  try {
    const { avatarUrl } = req.body;

    const user = await userService.updateAvatar(req.userId!, avatarUrl);

    return res.json({
      success: true,
      user,
    });
  } catch {
    return res.status(400).json({
      success: false,
      message: 'Failed',
    });
  }
}

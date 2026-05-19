import { Router } from 'express';

import {
  addSkill,
  getMyProfile,
  getMySessions,
  getPublicProfile,
  removeSkill,
  revokeSession,
  updateAvatar,
  updateProfile,
} from './user.controller';

import { protect } from '../auth/auth.middleware';

const router = Router();

router.get('/me', protect, getMyProfile);

router.patch('/me', protect, updateProfile);
router.post('/skills', protect, addSkill);

router.delete('/skills/:skillId', protect, removeSkill);
router.get('/public/:userId', getPublicProfile);
router.get('/sessions', protect, getMySessions);
router.delete('/sessions/:sessionId', protect, revokeSession);
router.patch('/avatar', protect, updateAvatar);

export default router;

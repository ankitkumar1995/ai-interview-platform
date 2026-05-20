import { Router } from 'express';

import {
  cancelInterview,
  createInterview,
  getInterviewById,
  listInterviews,
  updateInterview,
} from './interview.controller';

import { protect } from '../auth/auth.middleware';

const router = Router();

router.post('/', protect, createInterview);
router.get('/', protect, listInterviews);
router.get('/:interviewId', protect, getInterviewById);
router.patch('/:interviewId', protect, updateInterview);
router.post('/:interviewId/cancel', protect, cancelInterview);
export default router;

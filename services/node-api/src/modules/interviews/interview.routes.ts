import { Router } from 'express';

import { createInterview } from './interview.controller';

import { protect } from '../auth/auth.middleware';

const router = Router();

router.post('/', protect, createInterview);

export default router;

import { Router } from 'express';

import { createResume } from './resume.controller';

import { protect } from '../auth/auth.middleware';

const router = Router();

router.post('/', protect, createResume);

export default router;

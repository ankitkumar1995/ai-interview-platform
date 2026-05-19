import { Router } from 'express';

import { generateUploadUrl } from './upload.controller';

import { protect } from '../auth/auth.middleware';

const router = Router();

router.post('/signed-url', protect, generateUploadUrl);

export default router;

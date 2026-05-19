import { Router } from 'express';
import { signup, login, refresh, me, adminController } from './auth.controller';
import { authorize, protect } from './auth.middleware';

const router = Router();

router.post('/signup', signup);
router.post('/login', login);
router.post('/refresh', refresh);
router.get('/me', protect, me);
router.get('/admin', protect, authorize('ADMIN'), adminController);

export default router;

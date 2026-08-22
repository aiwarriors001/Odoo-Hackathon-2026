import express from 'express';
import { sendSuccess } from '../utils/response.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', requireAuth, (req, res) => {
  return sendSuccess(res, {
    message: 'Health check passed',
    user: req.user
  });
});

export default router;

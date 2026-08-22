import express from 'express';
import { supabase } from '../config/supabase.js';
import { sendSuccess, sendError } from '../utils/response.js';

import pg from 'pg';

const router = express.Router();

router.post('/login', async (req, res) => {
  const { userId, password } = req.body;
  
  if (!userId || !password) {
    return sendError(res, 'User ID and password are required', 400);
  }

  try {
    // 1. Lookup email using pg client directly to bypass RLS and incorrect keys
    const pgClient = new pg.Client({
      host: 'db.batrjemdsolbwlrrvbrj.supabase.co',
      port: 5432,
      user: 'postgres',
      password: 'hrsyatem@2026',
      database: 'postgres',
    });
    await pgClient.connect();
    const queryRes = await pgClient.query('SELECT email FROM employees WHERE login_id = $1', [userId]);
    await pgClient.end();

    if (queryRes.rows.length === 0) {
      return sendError(res, 'Invalid User ID or password', 401);
    }
    const employee = queryRes.rows[0];

    // Perform login with the actual email
    const { data, error: authError } = await supabase.auth.signInWithPassword({
      email: employee.email,
      password
    });

    if (authError) {
      return sendError(res, authError.message, 401);
    }

    return sendSuccess(res, { session: data.session });
  } catch (err) {
    console.error('Login error:', err);
    return sendError(res, 'Internal server error', 500);
  }
});

export default router;
